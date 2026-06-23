import { notFound } from "next/navigation";
import BerryDetailShell from "@/features/berries/components/BerryDetailShell";
import { getBerryDetail } from "@/features/berries/lib/api";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function BerryDetailPage({ params }: Props) {
  const { name } = await params;

  try {
    const berry = await getBerryDetail(name);
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <BerryDetailShell berry={berry} />
      </main>
    );
  } catch {
    notFound();
  }
}
