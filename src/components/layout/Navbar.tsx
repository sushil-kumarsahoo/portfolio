"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Command, FileText } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { stripHomeUrlHash } from "@/components/layout/ScrollManager";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("work");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    stripHomeUrlHash();
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-all duration-200 ${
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

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleSectionClick(event, item.id)}
                  className={`relative rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-md bg-surface-subtle"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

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
