import { notFound } from "next/navigation";
import PokemonDetailShell from "@/features/pokemon/components/PokemonDetailShell";
import { getPokemonDetail } from "@/features/pokemon/lib/api";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function PokemonDetailPage({ params }: Props) {
  const { name } = await params;

  try {
    const pokemon = await getPokemonDetail(name);
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <PokemonDetailShell pokemon={pokemon} />
      </main>
    );
  } catch {
    notFound();
  }
}
