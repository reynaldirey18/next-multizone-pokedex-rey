"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "@repo/ui/Button";
import Modal from "@repo/ui/Modal";
import AddPokemonForm from "./AddPokemonForm";

export default function AddPokemonButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)} className="w-full sm:w-auto">
        <Plus size={16} strokeWidth={2.25} />
        <span>Add Custom Pokémon</span>
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add Custom Pokémon"
      >
        <AddPokemonForm onSuccess={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
