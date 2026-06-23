"use client";

import { motion } from "motion/react";
import PokemonCard from "./PokemonCard";
import { SkeletonCard } from "@repo/ui/Skeleton";
import EmptyState from "@repo/ui/EmptyState";
import type { CustomPokemon, PokemonListItem } from "@repo/shared/types/pokemon";
import { mapListItemToDetail } from "../lib/mappers";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

type Props = {
  customItems: CustomPokemon[];
  apiItems: PokemonListItem[];
  isLoading?: boolean;
  filter?: string;
};

export default function PokemonGrid({
  customItems,
  apiItems,
  isLoading = false,
  filter = "all",
}: Props) {
  if (filter === "custom" && customItems.length === 0) {
    return <EmptyState message="No custom Pokémon yet." />;
  }

  if (!isLoading && apiItems.length === 0 && customItems.length === 0) {
    return <EmptyState message="No Pokémon found." />;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      {customItems.map((p) => (
        <motion.div key={p.id} variants={itemVariants}>
          <PokemonCard pokemon={p} />
        </motion.div>
      ))}

      {filter !== "custom" &&
        (isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <motion.div key={i} variants={itemVariants}>
                <SkeletonCard />
              </motion.div>
            ))
          : apiItems.map((item) => (
              <motion.div key={item.name} variants={itemVariants}>
                <PokemonCard pokemon={mapListItemToDetail(item)} />
              </motion.div>
            )))}
    </motion.div>
  );
}
