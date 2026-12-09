import { useId, type ReactNode } from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

const ICON_SIZE = "h-[18px] w-[18px]";

function renderTechGlyph(key: string, gradientId: string): ReactNode | null {
  switch (key) {
    case "next":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="currentColor" />
          <path
            d="M8.5 16.5V7.5l8.2 10.6m-1.7-4.8V7.5"
            stroke="var(--bg)"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <g fill="none" stroke="#38BDF8" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.7" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.7"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.7"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <path
            d="M7.5 11.2h4.2m-2.1 0v6.3m4.1-4.8c0-.9.8-1.5 2-1.5 1.1 0 1.8.4 2.1 1.1m-4.1 2c.2 1.2 1.1 1.6 2.2 1.9 1.1.3 2 .8 2 1.8 0 1.1-.9 1.7-2.2 1.7-1.2 0-2-.5-2.4-1.3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            d="M11.3 11.2v4.6c0 1.2-.6 1.8-1.6 1.8-.6 0-1.1-.2-1.5-.6m5.4-4.7c0-.7.7-1.2 1.6-1.2.8 0 1.4.3 1.7.9m-3.3 1.8c.2.9.9 1.3 1.8 1.6 1 .3 1.7.7 1.7 1.6 0 .9-.8 1.5-1.9 1.5-1 0-1.7-.4-2-.9"
            fill="none"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12Z"
          />
        </svg>
      );

    case "node":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2Z"
          />
          <path
            d="M12 7.2v9.6m-3.6-7.3 3.6-2.1 3.6 2.1"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.92"
          />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <rect
            x="2"
            y="3.5"
            width="20"
            height="17"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.78"
          />
          <path
            d="M6.2 12.2h4.2c0-1.6-.9-2.5-2.1-2.5-1.3 0-2.2 1-2.2 2.5s.9 2.5 2.3 2.5c.8 0 1.4-.3 1.8-.8m2.7-4 3.8 4.8m0-4.8-3.8 4.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12 2.5c-2.9 3.6-4.7 6.9-4.7 10.1 0 3.2 1.9 5.6 4.1 6.7l.6 2.2.6-2.2c2.2-1.1 4.1-3.5 4.1-6.7 0-3.2-1.8-6.5-4.7-10.1Z"
          />
          <path
            d="M12 7v12"
            stroke="#FFFFFF"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <ellipse cx="12" cy="7.2" rx="7.5" ry="3.2" fill="#336791" />
          <path
            d="M4.5 7.2v9.6c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V7.2"
            fill="#336791"
            opacity="0.88"
          />
          <path
            d="M4.5 12c0 1.75 3.4 3.1 7.5 3.1s7.5-1.35 7.5-3.1"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            opacity="0.75"
          />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4E82EE" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${gradientId})`}
            d="M12 2.2c.9 5.2 4.6 8.9 9.8 9.8-5.2.9-8.9 4.6-9.8 9.8-.9-5.2-4.6-8.9-9.8-9.8 5.2-.9 8.9-4.6 9.8-9.8Z"
          />
        </svg>
      );

    case "zod":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <path
            fill="#3068B7"
            d="M12 2.5 3.5 6.8v6.1c0 4.5 3.6 7.5 8.5 8.6 4.9-1.1 8.5-4.1 8.5-8.6V6.8L12 2.5Z"
          />
          <path
            d="M8.5 8.8h7L8.5 15.2h7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "vite":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <path
            fill="#646CFF"
            d="M21 5.2 12.4 20.5c-.2.3-.6.3-.8 0L3 5.2c-.2-.4.1-.8.5-.7l8.5 1.5c.1 0 .2 0 .3 0l8.2-1.5c.4-.1.7.3.5.7Z"
          />
          <path
            fill="#FFCA28"
            d="M15.8 3.2 10.6 4.3c-.2 0-.3.2-.3.4l-.6 6.2c0 .2.2.4.4.3l1.7-.4c.3-.1.6.2.5.5l-.5 2.9c-.1.3.3.6.6.4l1.1-.4c.3-.1.6.1.5.5l-.8 3.9c-.1.3.4.5.6.2l.2-.2 4.6-9.1c.1-.3-.1-.6-.4-.5l-1.9.4c-.3.1-.6-.2-.5-.5l1.3-4.6c.1-.3-.2-.6-.6-.5Z"
          />
        </svg>
      );

    case "jwt":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#18181B" />
          <path
            d="M12 5.5v13M6.4 8.8l11.2 6.4M17.6 8.8 6.4 15.2"
            stroke="#F43F5E"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case "puppeteer":
      return (
        <svg viewBox="0 0 24 24" className={ICON_SIZE} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10B981" />
          <rect
            x="7"
            y="8"
            width="10"
            height="8"
            rx="2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <path d="M7 10.5h10" stroke="#FFFFFF" strokeWidth="1.3" />
        </svg>
      );

    default:
      return null;
  }
}

function normalizeTechKey(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("next")) return "next";
  if (lower.includes("react")) return "react";
  if (lower.includes("typescript")) return "typescript";
  if (lower.includes("javascript")) return "javascript";
  if (lower.includes("tailwind")) return "tailwind";
  if (lower.includes("node") && !lower.includes("mailer")) return "node";
  if (lower.includes("express")) return "express";
  if (lower.includes("mongo")) return "mongodb";
  if (lower.includes("postgres")) return "postgresql";
  if (lower.includes("gemini")) return "gemini";
  if (lower.includes("zod")) return "zod";
  if (lower.includes("vite")) return "vite";
  if (lower.includes("jwt")) return "jwt";
  if (lower.includes("puppeteer")) return "puppeteer";
  return lower;
}

/**
 * Compact monochrome/brand-colored tech stack icon badge for project showcase cards.
 */
export function TechIcon({ name, className = "" }: TechIconProps) {
  const uid = useId();
  const glyph = renderTechGlyph(normalizeTechKey(name), `gemini-${uid}`);

  if (!glyph) {
    return (
      <span
        title={name}
        className={`inline-flex h-5 items-center rounded border border-border bg-surface px-1.5 font-mono text-[10px] font-medium text-fg-muted ${className}`}
      >
        {name}
      </span>
    );
  }

  return (
    <span
      title={name}
      aria-label={name}
      className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-fg transition-transform duration-150 hover:scale-110 ${className}`}
    >
      {glyph}
    </span>
  );
}
