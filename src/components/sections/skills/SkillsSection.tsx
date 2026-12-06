"use client";

import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillRow } from "./SkillRow";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border py-14 sm:py-16">
      <SectionHeader
        eyebrow="Technical Stack"
        title="Skills"
        className="mb-6"
      />

      <div className="divide-y divide-border border-t border-border">
        {SKILL_GROUPS.map((group, idx) => (
          <SkillRow key={group.category} group={group} index={idx} />
        ))}
      </div>
    </section>
  );
}
