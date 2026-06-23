"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@repo/shared/lib/supabase";
import type { CustomPokemon, PokemonStat } from "@repo/shared/types/pokemon";
import { mapDbRowToCustomPokemon } from "../lib/filter";

export async function getCustomPokemons(): Promise<CustomPokemon[]> {
  const { data, error } = await getSupabase().from("custom_pokemon").select("*");
  if (error) throw error;
  return (data ?? []).map(mapDbRowToCustomPokemon);
}

export async function getCustomPokemonById(id: string): Promise<CustomPokemon | null> {
  const { data, error } = await getSupabase()
    .from("custom_pokemon")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapDbRowToCustomPokemon(data) : null;
}

export async function addCustomPokemon(data: {
  name: string;
  types: string[];
  abilities: string[];
  stats: PokemonStat[];
}) {
  const row = {
    id: Date.now().toString(),
    name: data.name,
    types: data.types,
    abilities: data.abilities,
    stats: data.stats,
  };
  const { error } = await getSupabase().from("custom_pokemon").insert(row);
  if (error) throw error;
  revalidatePath("/pokemon");
  return mapDbRowToCustomPokemon(row);
}

export async function deleteCustomPokemon(id: string) {
  const { error } = await getSupabase().from("custom_pokemon").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/pokemon");
}
