import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type LinkSize = "sm" | "md";

interface ExternalLinkPillProps {
  href: string;
  label: string;
  icon?: ReactNode;
  ariaLabel?: string;
  size?: LinkSize;
  showArrow?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<LinkSize, string> = {
  sm: "h-8 gap-1 rounded-lg px-2.5 text-xs sm:gap-1.5 sm:px-3 sm:text-[13px]",
  md: "h-9 gap-2 rounded-[10px] px-4 text-[13px] sm:h-10 sm:text-sm",
};

export function ExternalLinkPill({
  href,
  label,
  icon,
  ariaLabel,
  size = "md",
  showArrow = false,
  className = "",
}: ExternalLinkPillProps) {
  const isMailto = href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      aria-label={ariaLabel}
      className={`btn-tactile group inline-flex items-center font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${SIZE_CLASSES[size]} ${className}`}
    >
      {icon && (
        <span className="shrink-0 text-fg-muted transition-transform duration-200 group-hover:scale-105 group-hover:text-fg">
          {icon}
        </span>
      )}
      <span>{label}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 text-fg-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
