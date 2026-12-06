"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import type { EducationItem } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/components/ui/MotionPrimitives";
import { Tag } from "@/components/ui/Tag";

interface EducationCardProps {
  item: EducationItem;
  index: number;
}

export function EducationCard({ item, index }: EducationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: EASE_EDITORIAL,
      }}
      className="rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-border-strong sm:p-6"
    >

      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap
              className="h-4 w-4 text-fg-muted"
              aria-hidden="true"
            />
            <h3 className="text-base font-semibold tracking-tight text-fg">
              {item.degree}
            </h3>
          </div>
          <p className="mt-1 text-sm text-fg-muted">
            {item.institution}
            {item.location ? `, ${item.location}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {item.metric && (
            <Tag variant="highlight" size="sm" tabular>
              {item.metric}
            </Tag>
          )}
          <Tag size="sm" tabular>
            {item.period}
          </Tag>
        </div>
      </div>

      {item.coursework && item.coursework.length > 0 && (
        <div className="mt-4 border-t border-border pt-3.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-faint">
            Relevant Coursework
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.coursework.map((course) => (
              <Tag key={course} mono={false}>
                {course}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
