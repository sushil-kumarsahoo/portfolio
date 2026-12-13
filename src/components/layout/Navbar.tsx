"use client";

import type { MouseEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Command, FileText } from "lucide-react";
import { stripHomeUrlHash } from "@/components/layout/ScrollManager";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
  { id: "home", label: "Home", mobileVisible: true },
  { id: "work", label: "Projects", mobileVisible: true },
  { id: "skills", label: "Skills", mobileVisible: false },
] as const;

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    stripHomeUrlHash();
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-shadow duration-200 ${
        isScrolled
          ? "border-b border-border bg-bg/90 shadow-xs backdrop-blur-md"
          : "border-b border-border/60 bg-bg/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-8">
        <nav aria-label="Sections" className="flex items-center gap-3.5 sm:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => handleSectionClick(event, item.id)}
              className={`font-sans text-[13px] font-medium text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-sm ${
                item.mobileVisible ? "" : "hidden sm:inline"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/resume"
            className="btn-tactile group inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-1.5 sm:px-2.5 sm:text-xs"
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
            className="btn-tactile group inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-1.5 sm:px-2.5 sm:text-xs"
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
            className="btn-tactile group hidden h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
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
