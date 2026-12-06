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
      className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-end ${className}`}
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-fg-faint">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-fg sm:text-2xl">
          {title}
        </h2>
      </div>
      {rightSlot ?? (description ? (
        <p className="text-xs text-fg-faint">{description}</p>
      ) : null)}
    </Reveal>
  );
}
