"use client";

import { EDUCATION } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EducationCard } from "./EducationCard";

export function EducationSection() {
  return (
    <section id="education" className="border-b border-border py-14 sm:py-16">
      <SectionHeader
        eyebrow="Academic Background"
        title="Education & Foundations"
      />

      <div className="space-y-6">
        {EDUCATION.map((item, idx) => (
          <EducationCard key={item.degree} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
