import EmptyState from "@repo/ui/EmptyState";
import BerryDetailShell from "@/features/berries/components/BerryDetailShell";
import { getCustomBerryById } from "@/features/berries/actions/berries";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function CustomBerryPage({ params }: Props) {
  const { name: id } = await params;
  const customBerry = await getCustomBerryById(id);

  if (!customBerry) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <EmptyState message="Custom berry not found." />
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <BerryDetailShell berry={customBerry} />
    </main>
  );
}
