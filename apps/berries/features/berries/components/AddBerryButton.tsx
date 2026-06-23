"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "@repo/ui/Button";
import Modal from "@repo/ui/Modal";
import AddBerryForm from "./AddBerryForm";

export default function AddBerryButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)} className="w-full sm:w-auto">
        <Plus size={16} strokeWidth={2.25} />
        <span>Add Custom Berry</span>
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add Custom Berry"
      >
        <AddBerryForm onSuccess={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
