import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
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
    <div
      className={`flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4 ${className}`}
    >
      <div>
        {eyebrow && (
          <p className="hidden font-mono text-xs uppercase tracking-widest text-fg-faint sm:block">
            {eyebrow}
          </p>
        )}
        <h2
          className={`${eyebrow ? "sm:mt-1 " : ""}text-lg font-semibold tracking-[-0.02em] text-fg sm:text-2xl`}
        >
          {title}
        </h2>
      </div>
      {rightSlot ?? (description ? (
        <p className="hidden text-xs text-fg-faint sm:block">{description}</p>
      ) : null)}
    </div>
  );
}
