"use client";

import { motion } from "motion/react";
import BerryCard from "./BerryCard";
import { SkeletonCard } from "@repo/ui/Skeleton";
import EmptyState from "@repo/ui/EmptyState";
import type { BerryListItem, CustomBerry } from "@repo/shared/types/berry";
import { mapBerryListItemToDetail } from "../lib/mappers";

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
  customItems: CustomBerry[];
  apiItems: BerryListItem[];
  filter?: string;
};

export default function BerryGrid({ customItems, apiItems, filter = "all" }: Props) {
  if (filter === "custom" && customItems.length === 0) {
    return <EmptyState message="No custom berries yet." />;
  }

  if (apiItems.length === 0 && customItems.length === 0) {
    return <EmptyState message="No berries found." />;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      {customItems.map((b) => (
        <motion.div key={b.id} variants={itemVariants}>
          <BerryCard berry={b} />
        </motion.div>
      ))}

      {filter !== "custom" &&
        apiItems.map((item) => (
          <motion.div key={item.name} variants={itemVariants}>
            <BerryCard berry={mapBerryListItemToDetail(item)} />
          </motion.div>
        ))}
    </motion.div>
  );
}
