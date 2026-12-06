"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-tactile group inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Printer
        className="h-3.5 w-3.5 text-fg-muted transition-colors group-hover:text-fg"
        aria-hidden="true"
      />
      <span>Print / Save PDF</span>
    </button>
  );
}
