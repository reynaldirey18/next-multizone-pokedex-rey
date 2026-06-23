import { Suspense } from "react";
import BerryGrid from "@/features/berries/components/BerryGrid";
import BerrySearch from "@/features/berries/components/BerrySearch";
import BerryPagination from "@/features/berries/components/BerryPagination";
import BerryFilter from "@/features/berries/components/BerryFilter";
import AddBerryButton from "@/features/berries/components/AddBerryButton";
import type { FilterType } from "@/features/berries/components/BerryFilter";
import { getCustomBerries } from "@/features/berries/actions/berries";
import { getBerryList } from "@/features/berries/lib/api";
import { filterBerryList } from "@/features/berries/lib/filter";

const LIMIT = 20;

type Props = {
  searchParams: Promise<{ page?: string; q?: string; filter?: string }>;
};

export default async function BerriesPage({ searchParams }: Props) {
  const { page, q, filter: filterParam } = await searchParams;
  const currentPage = Number(page) || 1;
  const offset = (currentPage - 1) * LIMIT;
  const filter = (filterParam ?? "all") as FilterType;

  const customBerries = await getCustomBerries();
  let apiResults: Awaited<ReturnType<typeof getBerryList>>["results"] = [];
  let totalPages = 1;

  if (filter !== "custom") {
    try {
      const data = await getBerryList(LIMIT, offset);
      apiResults = data.results;
      const isSearching = q && q.length >= 3;
      totalPages = isSearching ? 1 : Math.ceil(data.count / LIMIT);
    } catch {
      apiResults = [];
    }
  } else {
    totalPages = Math.max(Math.ceil(customBerries.length / LIMIT), 1);
  }

  const { customItems, apiItems } = filterBerryList({
    apiResults,
    customItems: customBerries,
    search: q,
    filter,
    limit: LIMIT,
    offset,
  });

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white/90">Berry Library</h1>
        <div className="flex w-full flex-col gap-3 sm:w-102 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <BerrySearch />
          </div>
          <AddBerryButton />
        </div>
      </div>

      <Suspense>
        <BerryFilter />
      </Suspense>

      <BerryGrid customItems={customItems} apiItems={apiItems} filter={filter} />

      <div className="flex justify-center mt-4">
        <Suspense>
          <BerryPagination currentPage={currentPage} totalPages={totalPages} />
        </Suspense>
      </div>
    </main>
  );
}
