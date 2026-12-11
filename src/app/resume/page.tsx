import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `CV — ${PROFILE.name}`,
  description: `Curriculum Vitae of ${PROFILE.name}, ${PROFILE.role}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg py-8 sm:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-3xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          scroll={false}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2">
          <PrintResumeButton />
          <ThemeToggle />
        </div>
      </div>

      <main className="mx-4 rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs sm:mx-auto sm:max-w-3xl sm:p-10 print:mx-0 print:max-w-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="border-b border-border pb-5 text-center sm:pb-6">
          <h1 className="text-xl font-semibold tracking-tight text-fg sm:text-3xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-fg-muted">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">|</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline decoration-border underline-offset-4 hover:text-fg"
            >
              {PROFILE.email}
            </a>
          </p>
          <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs text-fg-muted">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 hover:text-fg"
            >
              {PROFILE.linkedinDisplay}
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 hover:text-fg"
            >
              {PROFILE.githubDisplay}
            </a>
          </p>
        </header>

        <ResumeSection title="Summary">
          <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
            {PROFILE.summary} {PROFILE.secondarySummary}
          </p>
        </ResumeSection>

        <ResumeSection title="Technical Skills">
          <div className="mt-3 space-y-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-1 text-sm sm:grid-cols-[170px_1fr]"
              >
                <span className="font-medium text-fg">{group.category}:</span>
                <span className="text-fg-muted">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Projects">
          <div className="mt-3 space-y-6">
            {PROJECTS.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-fg">
                    {project.title} – {project.subtitle}
                  </h3>
                  <span className="font-mono text-xs text-fg-faint tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-fg-faint">
                  {project.stack.join(", ")}
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-fg-muted">
                  {project.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Education" bordered={false}>
          <div className="mt-3 space-y-4">
            {EDUCATION.map((item) => (
              <div key={item.degree}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-fg">
                    {item.degree}
                  </h3>
                  <span className="font-mono text-xs text-fg-faint tabular-nums">
                    {item.period}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-fg-muted">
                  <span>
                    {item.institution}
                    {item.location ? `, ${item.location}` : ""}
                  </span>
                  {item.metric && (
                    <span className="font-mono text-xs text-fg">
                      {item.metric}
                    </span>
                  )}
                </div>
                {item.coursework && item.coursework.length > 0 && (
                  <p className="mt-1 text-xs text-fg-faint">
                    Relevant Coursework: {item.coursework.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </ResumeSection>
      </main>
    </div>
  );
}
