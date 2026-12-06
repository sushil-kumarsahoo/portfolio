"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import { EASE_EDITORIAL, ScrollCard } from "@/components/ui/MotionPrimitives";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <ScrollCard>
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
        className="group rounded-2xl border border-border bg-surface-elevated p-5 transition-all hover:border-border-strong hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.08)] sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 font-mono text-xs text-fg-faint">
            <span className="tabular-nums">0{index + 1}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </div>
          <Tag size="sm" tabular>
            {project.year}
          </Tag>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <Link
            href={`/projects/${project.slug}`}
            className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-fg sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-fg-muted">
              {project.subtitle}
            </p>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="btn-tactile group/btn inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>View Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-fg-muted transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:text-fg"
                aria-hidden="true"
              />
            </Link>
            {project.repoUrl && (
              <ExternalLinkPill
                href={project.repoUrl}
                label="GitHub"
                ariaLabel={`View GitHub profile for ${project.title}`}
                icon={<GitHubIcon className="h-3.5 w-3.5" />}
                size="sm"
              />
            )}
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-4 block text-sm leading-relaxed text-fg-muted"
        >
          {project.summary}
        </Link>

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.architecture.map((node, stepIdx) => (
            <motion.div
              key={node.step}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.36,
                delay: stepIdx * 0.06,
                ease: EASE_EDITORIAL,
              }}
              className="rounded-xl border border-border bg-surface p-3.5 transition-colors group-hover:border-border-strong/60"
            >
              <div className="font-mono text-[10px] font-medium text-fg-faint tabular-nums">
                STEP {node.step}
              </div>
              <div className="mt-1 text-xs font-medium text-fg">
                {node.title}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </motion.article>
    </ScrollCard>
  );
}
