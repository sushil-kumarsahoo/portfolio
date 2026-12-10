"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ScrollCard } from "@/components/ui/MotionPrimitives";
import { TechIcon } from "@/components/ui/TechIcons";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const stackIcons = project.previewIcons ?? project.stack.slice(0, 6);

  return (
    <ScrollCard className="flex h-full flex-col">
      <article className="flex h-full flex-col">
        {/* Top visual showcase container */}
        <Link
          href={`/projects/${project.slug}`}
          className="group relative block overflow-hidden rounded-2xl border border-border bg-surface px-3.5 pt-3.5 pb-0 transition-[box-shadow,border-color] duration-300 hover:border-border-strong hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.09)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:hover:shadow-[0_16px_38px_-16px_rgba(0,0,0,0.6)] sm:px-4 sm:pt-4 sm:pb-0"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-fg-faint tabular-nums">
              0{index + 1}
            </span>
            <span className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
              {project.badge ?? project.category}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-x border-t border-border/80 bg-surface-elevated shadow-xs">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} showcase screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full flex-col justify-between p-4 pb-6 font-mono text-xs sm:p-5 sm:pb-7">
                <div className="space-y-2.5">
                  <div className="text-[11px] text-fg-faint">
                    {project.subtitle}
                  </div>
                  <ul className="space-y-1.5 text-[11.5px] leading-snug text-fg-muted">
                    {project.architecture.map((node) => (
                      <li key={node.step} className="flex items-baseline gap-2">
                        <span className="text-fg-faint tabular-nums">
                          {node.step}.
                        </span>
                        <span className="truncate">{node.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border/70 pt-2 text-[10.5px] text-fg-faint transition-colors group-hover:text-fg-muted">
                  Architecture &amp; implementation →
                </div>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/65 to-transparent ${
              project.image ? "h-16" : "h-6"
            }`}
          />
        </Link>

        {/* Below-card details */}
        <div className="mt-4 flex flex-1 flex-col px-0.5">
          <div className="flex items-start justify-between gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="text-base font-semibold tracking-[-0.015em] text-fg transition-colors hover:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[17px]"
            >
              {project.title}
            </Link>

            <div className="flex shrink-0 items-center gap-2 pt-0.5 text-fg-faint">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live site for ${project.title}`}
                  title="Live site"
                  className="rounded p-0.5 transition-colors hover:text-fg"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open GitHub for ${project.title}`}
                  title="GitHub"
                  className="rounded p-0.5 transition-colors hover:text-fg"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Inspect details for ${project.title}`}
                title="Inspect project"
                className="rounded p-0.5 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-fg"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
            {project.summary}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
            {stackIcons.map((tech) => (
              <TechIcon key={tech} name={tech} />
            ))}
          </div>
        </div>
      </article>
    </ScrollCard>
  );
}
