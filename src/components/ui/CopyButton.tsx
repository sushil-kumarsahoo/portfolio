"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

type CopyButtonVariant = "primary" | "secondary" | "inline";

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel: string;
  fallbackHref?: string;
  icon?: ReactNode;
  variant?: CopyButtonVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<CopyButtonVariant, string> = {
  primary:
    "btn-tactile group inline-flex h-9 items-center gap-2 rounded-[10px] px-4 text-[13px] font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-10 sm:text-sm",
  secondary:
    "btn-tactile group inline-flex h-8 items-center gap-1.5 rounded-lg px-3 font-mono text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  inline:
    "inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg",
};

export function CopyButton({
  value,
  label,
  copiedLabel,
  fallbackHref,
  icon,
  variant = "primary",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      if (fallbackHref) {
        window.location.href = fallbackHref;
      }
    }
  };

  const defaultIcon =
    variant === "inline" ? (
      <Copy className="h-3 w-3" aria-hidden="true" />
    ) : (
      <Copy
        className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:scale-105 group-hover:text-fg"
        aria-hidden="true"
      />
    );

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    >
      {copied ? (
        <Check
          className={`${variant === "inline" ? "h-3 w-3" : "h-4 w-4 shrink-0"} text-status`}
          aria-hidden="true"
        />
      ) : (
        icon ?? defaultIcon
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
