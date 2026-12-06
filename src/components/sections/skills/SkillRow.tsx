"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/components/ui/MotionPrimitives";
import { Tag } from "@/components/ui/Tag";

interface SkillRowProps {
  group: SkillGroup;
  index: number;
}

/**
 * Single clean skill row: category label on the left, skill tags on the right.
 */
export function SkillRow({ group, index }: SkillRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
        ease: EASE_EDITORIAL,
      }}
      className="flex flex-col gap-2.5 py-4 sm:flex-row sm:items-center sm:gap-6"
    >
      <div className="shrink-0 font-mono text-xs font-medium text-fg-faint sm:w-44">
        {group.category}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {group.items.map((item) => (
          <Tag key={item} variant="surface" size="sm">
            {item}
          </Tag>
        ))}
      </div>
    </motion.div>
  );
}
