"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import {
  EASE_EDITORIAL,
  Reveal,
  ScrollProgressBar,
} from "@/components/ui/MotionPrimitives";
import { SkillMonoIcon } from "@/components/ui/TechIcons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface ProjectDetailViewProps {
  project: ProjectItem;
  index: number;
  totalCount: number;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

function HighlightLine({ text }: { text: string }) {
  const colonIdx = text.indexOf(": ");
  if (colonIdx === -1) {
    return <span>{text}</span>;
  }

  return (
    <>
      <span className="font-medium text-fg">{text.slice(0, colonIdx)}</span>
      <span className="text-fg-muted"> — {text.slice(colonIdx + 2)}</span>
    </>
  );
}

export function ProjectDetailView({
  project,
  index,
  totalCount,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  return (
    <div className="relative min-h-screen">
      <ScrollProgressBar />

      <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            scroll={false}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-xs text-fg-faint tabular-nums sm:inline">
              0{index + 1} / 0{totalCount}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-14">
        {/* Project Overview & Screenshot */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="border-b border-border pb-8 sm:pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-fg-faint sm:text-xs">
              <span className="tabular-nums">0{index + 1}</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <ExternalLinkPill
                  href={project.liveUrl}
                  label="Live"
                  icon={<Globe className="h-3.5 w-3.5" />}
                  size="sm"
                />
              )}
              {project.repoUrl && (
                <ExternalLinkPill
                  href={project.repoUrl}
                  label="GitHub"
                  icon={<GitHubIcon className="h-3.5 w-3.5" />}
                  size="sm"
                />
              )}
            </div>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg sm:mt-4 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1 font-mono text-xs text-fg-faint sm:text-[15px]">
            {project.subtitle}
          </p>

          <p className="mt-3.5 text-[13.5px] leading-[1.65] text-fg-muted sm:mt-4 sm:text-base sm:leading-[1.7]">
            {project.summary}
          </p>

          {project.image && (
            <div className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/80 bg-surface">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 896px) 100vw, 832px"
                priority
                className="object-cover object-top"
              />
            </div>
          )}
        </motion.section>

        {/* Tech Stack */}
        <section className="border-b border-border py-6 sm:py-8">
          <Reveal>
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-fg sm:text-base">
              Tech Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-3.5 sm:gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-fg sm:px-2.5 sm:py-1 sm:text-xs"
                >
                  <SkillMonoIcon
                    name={tech}
                    className="h-3.5 w-3.5 shrink-0 text-fg/75"
                  />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Key Highlights (flat editorial list, no card boxes) */}
        <section className="border-b border-border py-6 sm:py-8">
          <Reveal>
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-fg sm:text-base">
              Key Features
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-[13px] leading-relaxed sm:mt-4 sm:space-y-3 sm:text-sm">
              {project.highlights.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fg-faint"
                  />
                  <p>
                    <HighlightLine text={feature} />
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* System Architecture (hairline rows, no card boxes) */}
        <section className="border-b border-border py-6 sm:py-8">
          <Reveal>
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-fg sm:text-base">
              Architecture
            </h2>
            <div className="mt-2.5 divide-y divide-border/70 sm:mt-3">
              {project.architecture.map((node) => (
                <div
                  key={node.step}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[200px_1fr] sm:gap-6 sm:py-3.5"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-fg-faint tabular-nums sm:text-xs">
                      {node.step}
                    </span>
                    <h3 className="text-[13px] font-medium text-fg sm:text-sm">
                      {node.title}
                    </h3>
                  </div>
                  <p className="text-[13px] leading-relaxed text-fg-muted sm:text-sm">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Security & Reliability */}
        <section className="border-b border-border py-6 sm:py-8">
          <Reveal>
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-fg sm:text-base">
              Security &amp; Data Integrity
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-[13px] text-fg-muted sm:mt-3.5 sm:grid-cols-2 sm:text-sm">
              {project.securityAndData.map((control) => (
                <li key={control} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="font-mono text-xs text-fg-faint">
                    —
                  </span>
                  <span>{control}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="flex flex-wrap items-center justify-between gap-6 pt-8"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group inline-flex flex-col items-start transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-faint group-hover:text-fg-muted">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Previous</span>
            </span>
            <span className="mt-1 text-sm font-semibold text-fg group-hover:text-fg-muted">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex flex-col items-end text-right transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-faint group-hover:text-fg-muted">
              <span>Next</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-1 text-sm font-semibold text-fg group-hover:text-fg-muted">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
