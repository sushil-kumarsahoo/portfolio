"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import {
  EASE_EDITORIAL,
  ParallaxGlow,
  Reveal,
  ScrollProgressBar,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { Tag } from "@/components/ui/Tag";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface ProjectDetailViewProps {
  project: ProjectItem;
  index: number;
  totalCount: number;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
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
      <ParallaxGlow />

      <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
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

      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="border-b border-border pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-fg-faint">
              <span className="tabular-nums">0{index + 1}</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
            </div>

            <div className="flex items-center gap-2">
              <Tag size="sm" tabular>
                {project.year}
              </Tag>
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

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1.5 font-mono text-sm text-fg-muted sm:text-base">
            {project.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted">
            {project.summary}
          </p>

          {project.image && (
            <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-surface p-2 sm:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/80 bg-surface-elevated">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 896px) 100vw, 832px"
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Tech Stack Section */}
        <section className="border-b border-border py-10">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest text-fg-faint">
              Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech} variant="surface" size="sm">
                  {tech}
                </Tag>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Key Features & Implementation */}
        <section className="border-b border-border py-10">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest text-fg-faint">
              Features & Implementation
            </h2>
            <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-fg">
              What Was Built
            </h3>
          </Reveal>

          <StaggerGroup className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.highlights.map((feature, idx) => (
              <StaggerItem
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-border bg-surface-elevated p-4 transition-colors hover:border-border-strong"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-fg"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-mono text-[10px] text-fg-faint tabular-nums">
                    FEATURE 0{idx + 1}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    {feature}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* System Architecture Pipeline */}
        <section className="border-b border-border py-10">
          <Reveal>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg-faint">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>System Architecture</span>
            </div>
            <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-fg">
              Request & Data Lifecycle
            </h3>
          </Reveal>

          <StaggerGroup className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.architecture.map((node) => (
              <StaggerItem
                key={node.step}
                className="rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-fg tabular-nums">
                    STEP {node.step}
                  </span>
                  <h4 className="text-sm font-semibold text-fg">
                    {node.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                  {node.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Security & Reliability Controls */}
        <section className="border-b border-border py-10">
          <Reveal>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg-faint">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Security & Data Integrity</span>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {project.securityAndData.map((control) => (
                <li
                  key={control}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-fg"
                >
                  {control}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 gap-3 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 transition-all hover:border-border-strong hover:bg-surface"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-faint">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Previous Project</span>
            </span>
            <span className="mt-2 text-base font-semibold tracking-tight text-fg">
              {prevProject.title}
            </span>
            <span className="mt-0.5 text-xs text-fg-muted">
              {prevProject.subtitle}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between rounded-2xl border border-border bg-surface-elevated p-5 text-right transition-all hover:border-border-strong hover:bg-surface"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-faint">
              <span>Next Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 text-base font-semibold tracking-tight text-fg">
              {nextProject.title}
            </span>
            <span className="mt-0.5 text-xs text-fg-muted">
              {nextProject.subtitle}
            </span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
