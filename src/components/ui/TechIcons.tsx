import type { ReactNode } from "react";
import Express from "@thesvg/react/express";
import Gemini from "@thesvg/react/gemini";
import Javascript from "@thesvg/react/javascript";
import Jwt from "@thesvg/react/jwt";
import Mongodb from "@thesvg/react/mongodb";
import Nextdotjs from "@thesvg/react/nextdotjs";
import Nodejs from "@thesvg/react/nodejs";
import Postgresql from "@thesvg/react/postgresql";
import Puppeteer from "@thesvg/react/puppeteer";
import ReactIcon from "@thesvg/react/react";
import TailwindCss from "@thesvg/react/tailwind-css";
import Typescript from "@thesvg/react/typescript";
import Vite from "@thesvg/react/vite";
import Zod from "@thesvg/react/zod";

interface TechIconProps {
  name: string;
  className?: string;
}

const ICON_CLASS = "h-[18px] w-[18px]";

const TECH_ICON_RENDERERS: Record<string, (cls: string) => ReactNode> = {
  react: (cls) => (
    <>
      <ReactIcon variant="light" className={`${cls} dark:hidden`} aria-hidden="true" />
      <ReactIcon variant="dark" className={`${cls} hidden dark:block`} aria-hidden="true" />
    </>
  ),
  nodejs: (cls) => <Nodejs className={cls} aria-hidden="true" />,
  express: (cls) => <Express variant="mono" className={cls} aria-hidden="true" />,
  mongodb: (cls) => (
    <Mongodb className={`${cls} brightness-95 dark:brightness-100`} aria-hidden="true" />
  ),
  gemini: (cls) => <Gemini className={cls} aria-hidden="true" />,
  zod: (cls) => <Zod className={cls} aria-hidden="true" />,
  tailwind: (cls) => <TailwindCss className={cls} aria-hidden="true" />,
  jwt: (cls) => (
    <Jwt className={`${cls} [&>path:first-of-type]:fill-fg`} aria-hidden="true" />
  ),
  typescript: (cls) => <Typescript className={cls} aria-hidden="true" />,
  javascript: (cls) => (
    <Javascript className={`${cls} rounded-[3px]`} aria-hidden="true" />
  ),
  nextjs: (cls) => (
    <Nextdotjs
      className={`${cls} rounded-full dark:ring-1 dark:ring-white/20`}
      aria-hidden="true"
    />
  ),
  postgresql: (cls) => <Postgresql className={cls} aria-hidden="true" />,
  vite: (cls) => <Vite className={cls} aria-hidden="true" />,
  puppeteer: (cls) => <Puppeteer className={cls} aria-hidden="true" />,
};

function normalizeTechKey(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("next")) return "nextjs";
  if (lower.includes("react")) return "react";
  if (lower.includes("typescript")) return "typescript";
  if (lower.includes("javascript")) return "javascript";
  if (lower.includes("tailwind")) return "tailwind";
  if (lower.includes("node") && !lower.includes("mailer")) return "nodejs";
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
 * Compact `@thesvg/react` tech stack icon badge for project showcase cards.
 */
export function TechIcon({ name, className = "" }: TechIconProps) {
  const renderIcon = TECH_ICON_RENDERERS[normalizeTechKey(name)];

  if (!renderIcon) {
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
      {renderIcon(ICON_CLASS)}
    </span>
  );
}
