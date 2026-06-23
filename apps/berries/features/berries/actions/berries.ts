"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@repo/shared/lib/supabase";
import type { CustomBerry } from "@repo/shared/types/berry";
import { mapDbRowToCustomBerry } from "../lib/filter";

export async function getCustomBerries(): Promise<CustomBerry[]> {
  const { data, error } = await getSupabase().from("custom_berries").select("*");
  if (error) throw error;
  return (data ?? []).map(mapDbRowToCustomBerry);
}

export async function getCustomBerryById(id: string): Promise<CustomBerry | null> {
  const { data, error } = await getSupabase()
    .from("custom_berries")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapDbRowToCustomBerry(data) : null;
}

export async function addCustomBerry(data: Omit<CustomBerry, "id" | "isCustom">) {
  const row = {
    id: Date.now().toString(),
    name: data.name,
    firmness: data.firmness,
    flavors: data.flavors,
    natural_gift_type: data.natural_gift_type,
    smoothness: data.smoothness,
  };
  const { error } = await getSupabase().from("custom_berries").insert(row);
  if (error) throw error;
  revalidatePath("/berries");
  return mapDbRowToCustomBerry(row);
}

export async function deleteCustomBerry(id: string) {
  const { error } = await getSupabase().from("custom_berries").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/berries");
}
