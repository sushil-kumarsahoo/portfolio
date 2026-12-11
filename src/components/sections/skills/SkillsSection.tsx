"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/components/ui/MotionPrimitives";
import { SkillMonoIcon } from "@/components/ui/TechIcons";

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border py-8 sm:py-12">
      <div className="mb-4 border-b border-border/70 pb-2.5 sm:mb-5 sm:pb-3">
        <h2 className="text-lg font-semibold tracking-[-0.025em] text-fg sm:text-2xl">
          Skills
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="flex flex-wrap gap-1.5 sm:gap-2"
      >
        {ALL_SKILLS.map((skill) => (
          <span
            key={skill}
            className="inline-flex grow items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-fg transition-[border-color] hover:border-border-strong sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[13px]"
          >
            <SkillMonoIcon
              name={skill}
              className="h-3.5 w-3.5 shrink-0 text-fg/80 sm:h-[15px] sm:w-[15px]"
            />
            <span>{skill}</span>
          </span>
        ))}
        <span aria-hidden="true" className="basis-0 grow-[999]" />
      </motion.div>
    </section>
  );
}
