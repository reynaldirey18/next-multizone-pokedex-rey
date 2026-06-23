import type { BerryDetail, BerryListResponse } from "@repo/shared/types/berry";

const BASE = process.env.POKEAPI_URL ?? "https://pokeapi.co/api/v2";

export async function getBerryList(limit: number, offset: number): Promise<BerryListResponse> {
  const res = await fetch(`${BASE}/berry?limit=${limit}&offset=${offset}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch berry list");
  return res.json();
}

export async function getBerryDetail(name: string): Promise<BerryDetail> {
  const res = await fetch(`${BASE}/berry/${name}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Not found");
  return res.json();
}
