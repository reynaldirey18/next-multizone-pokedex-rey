"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Button from "@repo/ui/Button";
import { deleteCustomPokemon } from "../actions/pokemon";

type Props = {
  id: string;
};

export default function DeletePokemonButton({ id }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="danger"
      size="sm"
      isLoading={isPending}
      onClick={() =>
        startTransition(async () => {
          await deleteCustomPokemon(id);
          router.push("/pokemon");
          router.refresh();
        })
      }
    >
      Delete
    </Button>
  );
}
