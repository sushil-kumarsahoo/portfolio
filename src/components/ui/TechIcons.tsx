import type { ReactNode } from "react";
import Aws from "@thesvg/react/aws";
import Cplusplus from "@thesvg/react/cplusplus";
import Docker from "@thesvg/react/docker";
import Express from "@thesvg/react/express";
import Gemini from "@thesvg/react/gemini";
import Git from "@thesvg/react/git";
import Javascript from "@thesvg/react/javascript";
import Jwt from "@thesvg/react/jwt";
import Mongodb from "@thesvg/react/mongodb";
import Mysql from "@thesvg/react/mysql";
import Nextdotjs from "@thesvg/react/nextdotjs";
import Nodedotjs from "@thesvg/react/nodedotjs";
import Postgresql from "@thesvg/react/postgresql";
import Prisma from "@thesvg/react/prisma";
import Puppeteer from "@thesvg/react/puppeteer";
import ReactIcon from "@thesvg/react/react";
import Redis from "@thesvg/react/redis";
import Socketdotio from "@thesvg/react/socketdotio";
import TailwindCss from "@thesvg/react/tailwind-css";
import Typescript from "@thesvg/react/typescript";
import Vite from "@thesvg/react/vite";
import Zod from "@thesvg/react/zod";

interface TechIconProps {
  name: string;
  className?: string;
}

const ICON_CLASS = "h-5 w-5";

const TECH_ICON_RENDERERS: Record<string, (cls: string) => ReactNode> = {
  react: (cls) => (
    <>
      <ReactIcon variant="light" className={`${cls} dark:hidden`} aria-hidden="true" />
      <ReactIcon variant="dark" className={`${cls} hidden dark:block`} aria-hidden="true" />
    </>
  ),
  nodejs: (cls) => <Nodedotjs className={cls} aria-hidden="true" />,
  express: (cls) => (
    <span
      className={`${cls} inline-flex items-center justify-center rounded-[3px] border border-fg/65 text-fg`}
    >
      <Express variant="mono" className="h-[14px] w-[14px]" aria-hidden="true" />
    </span>
  ),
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
  prisma: (cls) => <Prisma variant="mono" className={cls} aria-hidden="true" />,
  mysql: (cls) => <Mysql className={cls} aria-hidden="true" />,
  docker: (cls) => <Docker className={cls} aria-hidden="true" />,
  aws: (cls) => <Aws className={cls} aria-hidden="true" />,
  redis: (cls) => <Redis className={cls} aria-hidden="true" />,
  socketio: (cls) => (
    <Socketdotio variant="mono" className={cls} aria-hidden="true" />
  ),
  vite: (cls) => <Vite className={cls} aria-hidden="true" />,
  puppeteer: (cls) => <Puppeteer className={cls} aria-hidden="true" />,
  git: (cls) => <Git className={cls} aria-hidden="true" />,
  cpp: (cls) => <Cplusplus className={cls} aria-hidden="true" />,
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
  if (lower.includes("prisma")) return "prisma";
  if (lower.includes("mysql")) return "mysql";
  if (lower.includes("docker")) return "docker";
  if (lower.includes("aws")) return "aws";
  if (lower.includes("redis")) return "redis";
  if (lower.includes("socket")) return "socketio";
  if (lower.includes("gemini")) return "gemini";
  if (lower.includes("zod")) return "zod";
  if (lower.includes("vite")) return "vite";
  if (lower.includes("jwt")) return "jwt";
  if (lower.includes("puppeteer")) return "puppeteer";
  if (lower === "git") return "git";
  if (lower.includes("c++")) return "cpp";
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
        className={`inline-flex h-5 items-center rounded border border-border bg-surface px-1.5 font-mono text-[10px] font-medium text-fg-muted ${className}`}
      >
        {name}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={`group/icon relative inline-flex h-6 w-6 items-center justify-center rounded-md text-fg ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-fg px-2.5 py-1 font-sans text-[11px] font-medium leading-none tracking-tight text-bg opacity-0 shadow-md transition-all duration-150 group-hover/icon:translate-y-0 group-hover/icon:opacity-100"
      >
        {name}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-fg" />
      </span>
      <span className="inline-flex items-center justify-center transition-transform duration-150 group-hover/icon:scale-110">
        {renderIcon(ICON_CLASS)}
      </span>
    </span>
  );
}
