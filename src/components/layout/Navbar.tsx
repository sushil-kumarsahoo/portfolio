"use client";

import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Command, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-shadow duration-200 ${
        isScrolled
          ? "border-b border-border bg-bg/90 shadow-xs backdrop-blur-md"
          : "border-b border-border/60 bg-bg/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-fg"
        >
          <ProfileAvatar
            size="sm"
            className="transition-colors group-hover:border-border-strong"
          />
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/resume"
            className="btn-tactile group inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <FileText
              className="h-3.5 w-3.5 text-fg-muted transition-colors group-hover:text-fg"
              aria-hidden="true"
            />
            <span>CV</span>
          </Link>

          <a
            href="/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View LLM profile summary (llms.txt)"
            className="btn-tactile group inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <FileText
              className="h-3.5 w-3.5 text-fg-muted transition-colors group-hover:text-fg"
              aria-hidden="true"
            />
            <span>llms.txt</span>
          </a>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="btn-tactile group inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Command
              className="h-3.5 w-3.5 text-fg-muted transition-colors group-hover:text-fg"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="hidden rounded border border-border bg-surface-subtle px-1 py-0.5 font-mono text-[10px] leading-none text-fg-faint sm:inline-block">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
