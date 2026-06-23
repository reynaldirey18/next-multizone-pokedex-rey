"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Button from "@repo/ui/Button";
import { deleteCustomBerry } from "../actions/berries";

export default function DeleteBerryButton({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="danger"
      size="sm"
      isLoading={isPending}
      onClick={() =>
        startTransition(async () => {
          await deleteCustomBerry(id);
          router.push("/berries");
          router.refresh();
        })
      }
    >
      Delete
    </Button>
  );
}
