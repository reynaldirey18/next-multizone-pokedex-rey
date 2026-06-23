import type { PokemonDetail, PokemonListResponse } from "@repo/shared/types/pokemon";

const BASE = process.env.POKEAPI_URL ?? "https://pokeapi.co/api/v2";

export async function getPokemonList(
  limit: number,
  offset: number
): Promise<PokemonListResponse> {
  const res = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch pokemon list");
  return res.json();
}

export async function getPokemonDetail(name: string): Promise<PokemonDetail> {
  const res = await fetch(`${BASE}/pokemon/${name}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Not found");
  return res.json();
}
