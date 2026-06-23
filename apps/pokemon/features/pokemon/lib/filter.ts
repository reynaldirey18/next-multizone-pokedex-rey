import type {
  CustomPokemon,
  PokemonListItem,
  PokemonStat,
} from "@repo/shared/types/pokemon";
import type { FilterType } from "../components/PokemonFilter";

export function mapDbRowToCustomPokemon(row: {
  id: string;
  name: string;
  types: string[];
  abilities: string[];
  stats: PokemonStat[];
}): CustomPokemon {
  return { ...row, isCustom: true };
}

export function filterPokemonList({
  apiResults,
  customItems,
  search,
  filter,
  limit,
  offset,
}: {
  apiResults: PokemonListItem[];
  customItems: CustomPokemon[];
  search?: string;
  filter: FilterType;
  limit: number;
  offset: number;
}) {
  const query = search && search.length >= 3 ? search.toLowerCase() : "";
  const filteredCustom = query
    ? customItems.filter((p) => p.name.includes(query))
    : customItems;

  const isCustomOnly = filter === "custom";
  const customSlice = isCustomOnly
    ? filteredCustom.slice(offset, offset + limit)
    : filter === "all" && offset === 0
      ? filteredCustom
      : [];

  const filteredApi = query
    ? apiResults.filter((p) => p.name.includes(query))
    : apiResults;

  const apiItems = isCustomOnly ? [] : filteredApi;

  return { customItems: customSlice, apiItems };
}
