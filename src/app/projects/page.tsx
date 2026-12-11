import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/portfolio";
import { ProjectCard } from "@/components/sections/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Projects — ${PROFILE.name}`,
  description: `Full-stack projects built by ${PROFILE.name}.`,
};

export default function ProjectsIndexPage() {
  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            scroll={false}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Selected Work"
          title="All Projects"
          description="Select a project to inspect features, architecture, and stack"
          className="mb-6 sm:mb-10"
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 sm:gap-y-10">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </main>
    </div>
  );
}
