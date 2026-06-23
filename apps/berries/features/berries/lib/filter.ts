import type { BerryListItem, CustomBerry } from "@repo/shared/types/berry";
import type { FilterType } from "../components/BerryFilter";

export function mapDbRowToCustomBerry(row: {
  id: string;
  name: string;
  firmness: string | null;
  flavors: string[] | unknown;
  natural_gift_type: string | null;
  smoothness: number | null;
}): CustomBerry {
  return {
    id: row.id,
    name: row.name,
    firmness: row.firmness ?? "",
    flavors: Array.isArray(row.flavors) ? (row.flavors as string[]) : [],
    natural_gift_type: row.natural_gift_type ?? "",
    smoothness: row.smoothness ?? 50,
    isCustom: true,
  };
}

export function filterBerryList({
  apiResults,
  customItems,
  search,
  filter,
  limit,
  offset,
}: {
  apiResults: BerryListItem[];
  customItems: CustomBerry[];
  search?: string;
  filter: FilterType;
  limit: number;
  offset: number;
}) {
  const query = search && search.length >= 3 ? search.toLowerCase() : "";
  const filteredCustom = query
    ? customItems.filter((b) => b.name.includes(query))
    : customItems;

  const isCustomOnly = filter === "custom";
  const customSlice = isCustomOnly
    ? filteredCustom.slice(offset, offset + limit)
    : filter === "all" && offset === 0
      ? filteredCustom
      : [];

  const filteredApi = query
    ? apiResults.filter((b) => b.name.includes(query))
    : apiResults;

  const apiItems = isCustomOnly ? [] : filteredApi;

  return { customItems: customSlice, apiItems };
}
