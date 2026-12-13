import Link from "next/link";
import { FileText, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  return (
    <footer id="contact" className="py-6 sm:py-10">
      <div className="flex items-start justify-between gap-4 text-[11px] text-fg-faint sm:items-center sm:text-xs">
        <div className="flex flex-col items-start gap-0.5">
          <span className="font-signature text-lg font-light tracking-wide text-fg-muted/85 select-none sm:text-xl">
            {PROFILE.name}
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="flex shrink-0 items-center gap-3 pt-1 font-mono sm:gap-4 sm:pt-0">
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
        </div>
      </div>
    </footer>
  );
}
