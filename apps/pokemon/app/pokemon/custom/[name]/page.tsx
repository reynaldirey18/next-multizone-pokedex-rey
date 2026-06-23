import EmptyState from "@repo/ui/EmptyState";
import PokemonDetailShell from "@/features/pokemon/components/PokemonDetailShell";
import { getCustomPokemonById } from "@/features/pokemon/actions/pokemon";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function CustomPokemonPage({ params }: Props) {
  const { name: id } = await params;
  const customPokemon = await getCustomPokemonById(id);

  if (!customPokemon) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <EmptyState message="Custom Pokémon not found." />
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <PokemonDetailShell pokemon={customPokemon} />
    </main>
  );
}
