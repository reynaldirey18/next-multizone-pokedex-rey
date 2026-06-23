"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import BerryDetailView from "./BerryDetailView";
import DeleteBerryButton from "./DeleteBerryButton";
import type { BerryDetail, CustomBerry } from "@repo/shared/types/berry";

export default function BerryDetailShell({
  berry,
}: {
  berry: BerryDetail | CustomBerry;
}) {
  const router = useRouter();
  const isCustom = "isCustom" in berry;

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-1 text-white/60 hover:text-white/90 transition-colors"
        >
          <ChevronLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        {isCustom && <DeleteBerryButton id={berry.id} />}
      </div>
      <div className="glass-card rounded-2xl p-6">
        <BerryDetailView berry={berry} />
      </div>
    </>
  );
}
