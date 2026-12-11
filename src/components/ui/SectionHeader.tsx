import type { ReactNode } from "react";
import { Reveal } from "./MotionPrimitives";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  rightSlot,
  className = "mb-8",
}: SectionHeaderProps) {
  return (
    <Reveal
      className={`flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4 ${className}`}
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-fg-faint sm:text-xs">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-fg sm:mt-1.5 sm:text-2xl">
          {title}
        </h2>
      </div>
      {rightSlot ?? (description ? (
        <p className="text-[11px] text-fg-faint sm:text-xs">{description}</p>
      ) : null)}
    </Reveal>
  );
}
