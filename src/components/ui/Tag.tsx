import type { ReactNode } from "react";

type TagVariant = "default" | "surface" | "highlight";
type TagSize = "xs" | "sm";

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
  size?: TagSize;
  mono?: boolean;
  tabular?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<TagVariant, string> = {
  default: "border-border bg-surface text-fg-muted",
  surface: "border-border bg-surface text-fg hover:border-border-strong",
  highlight: "border-border-strong bg-surface-subtle font-medium text-fg",
};

const SIZE_CLASSES: Record<TagSize, string> = {
  xs: "px-2.5 py-0.5 text-[11px]",
  sm: "px-3 py-1 text-xs",
};

export function Tag({
  children,
  variant = "default",
  size = "xs",
  mono = true,
  tabular = false,
  className = "",
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border transition-colors ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
        mono ? "font-mono" : ""
      } ${tabular ? "tabular-nums" : ""} ${className}`}
    >
      {children}
    </span>
  );
}
