"use client";

import Link from "next/link";
import { FileText, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ContactFooter() {
  return (
    <footer id="contact" className="py-14 sm:py-16">
      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-faint">
            Get in Touch
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-fg">
            Let&apos;s build something dependable.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
            Currently pursuing my MCA at Indira Gandhi Institute of Technology,
            Sarang and looking for full-stack / backend engineering internships
            and developer roles.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <CopyButton
              value={PROFILE.email}
              label={PROFILE.email}
              copiedLabel="Copied email"
              fallbackHref={`mailto:${PROFILE.email}`}
              icon={
                <Mail
                  className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:scale-105 group-hover:text-fg"
                  aria-hidden="true"
                />
              }
              variant="primary"
            />

            <ExternalLinkPill
              href={PROFILE.github}
              label="GitHub"
              icon={<GitHubIcon className="h-4 w-4" />}
            />

            <ExternalLinkPill
              href={PROFILE.linkedin}
              label="LinkedIn"
              icon={<LinkedInIcon className="h-4 w-4" />}
            />
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-fg-faint sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">·</span>
          <span>No third-party ad trackers</span>
        </div>

        <div className="flex items-center gap-4 font-mono">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>/resume</span>
          </Link>
          <a
            href="/llms.txt"
            className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>/llms.txt</span>
          </a>
          <CopyButton
            value={PROFILE.email}
            label="Copy email"
            copiedLabel="Copied"
            variant="inline"
          />
        </div>
      </div>
    </footer>
  );
}
