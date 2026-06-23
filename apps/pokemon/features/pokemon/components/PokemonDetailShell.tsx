"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import PokemonDetailView from "./PokemonDetailView";
import DeletePokemonButton from "./DeletePokemonButton";
import type { CustomPokemon, PokemonDetail } from "@repo/shared/types/pokemon";

type Props = {
  pokemon: PokemonDetail | CustomPokemon;
};

export default function PokemonDetailShell({ pokemon }: Props) {
  const router = useRouter();
  const isCustom = "isCustom" in pokemon;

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
        {isCustom && <DeletePokemonButton id={pokemon.id} />}
      </div>
      <div className="glass-card rounded-2xl p-6">
        <PokemonDetailView pokemon={pokemon} />
      </div>
    </>
  );
}
