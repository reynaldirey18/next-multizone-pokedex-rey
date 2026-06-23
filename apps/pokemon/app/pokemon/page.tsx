import { Suspense } from "react";
import PokemonGrid from "@/features/pokemon/components/PokemonGrid";
import PokemonSearch from "@/features/pokemon/components/PokemonSearch";
import PokemonPagination from "@/features/pokemon/components/PokemonPagination";
import PokemonFilter from "@/features/pokemon/components/PokemonFilter";
import AddPokemonButton from "@/features/pokemon/components/AddPokemonButton";
import type { FilterType } from "@/features/pokemon/components/PokemonFilter";
import { getCustomPokemons } from "@/features/pokemon/actions/pokemon";
import { getPokemonList } from "@/features/pokemon/lib/api";
import { filterPokemonList } from "@/features/pokemon/lib/filter";

const LIMIT = 20;

type Props = {
  searchParams: Promise<{ page?: string; q?: string; filter?: string }>;
};

export default async function PokemonPage({ searchParams }: Props) {
  const { page, q, filter: filterParam } = await searchParams;
  const currentPage = Number(page) || 1;
  const offset = (currentPage - 1) * LIMIT;
  const filter = (filterParam ?? "all") as FilterType;

  const customPokemons = await getCustomPokemons();
  let apiResults: Awaited<ReturnType<typeof getPokemonList>>["results"] = [];
  let totalPages = 1;

  if (filter !== "custom") {
    try {
      const data = await getPokemonList(LIMIT, offset);
      apiResults = data.results;
      const isSearching = q && q.length >= 3;
      totalPages = isSearching ? 1 : Math.ceil(data.count / LIMIT);
    } catch {
      apiResults = [];
    }
  } else {
    totalPages = Math.max(Math.ceil(customPokemons.length / LIMIT), 1);
  }

  const { customItems, apiItems } = filterPokemonList({
    apiResults,
    customItems: customPokemons,
    search: q,
    filter,
    limit: LIMIT,
    offset,
  });

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white/90">Pokémon Library</h1>
        <div className="flex w-full flex-col gap-3 sm:w-102 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <PokemonSearch />
          </div>
          <AddPokemonButton />
        </div>
      </div>

      <Suspense>
        <PokemonFilter />
      </Suspense>

      <PokemonGrid
        customItems={customItems}
        apiItems={apiItems}
        filter={filter}
      />

      <div className="flex justify-center mt-4">
        <Suspense>
          <PokemonPagination currentPage={currentPage} totalPages={totalPages} />
        </Suspense>
      </div>
    </main>
  );
}
