"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sparkles,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  getGmailComposeUrl,
  isMobileDevice,
} from "@/data/portfolio";
import { stripHomeUrlHash } from "@/components/layout/ScrollManager";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import { EASE_EDITORIAL, MotionProvider } from "@/components/ui/MotionPrimitives";
import { toggleSiteTheme } from "@/components/ui/ThemeToggle";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items: PaletteItem[] = useMemo(() => {
    const copyAndFeedback = (id: string, text: string) => {
      navigator.clipboard?.writeText(text).catch(() => {});
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId(null);
        onClose();
      }, 650);
    };

    const jumpTo = (hash: string) => {
      onClose();
      const target = document.getElementById(hash);
      target?.scrollIntoView({ behavior: "smooth" });
      stripHomeUrlHash();
    };

    return [
      {
        id: "nav-work",
        group: "Navigate",
        label: "Jump to Projects",
        hint: "#work",
        icon: <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => jumpTo("work"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Jump to Technical Stack",
        hint: "#skills",
        icon: <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => jumpTo("skills"),
      },
      {
        id: "nav-activity",
        group: "Navigate",
        label: "Jump to GitHub Activity",
        hint: "#activity",
        icon: <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => jumpTo("activity"),
      },
      {
        id: "nav-resume",
        group: "Navigate",
        label: "Open Printable CV / Resume",
        hint: "/resume",
        icon: <FileText className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => {
          onClose();
          router.push("/resume");
        },
      },
      {
        id: "nav-llms",
        group: "Navigate",
        label: "View LLM Profile Summary",
        hint: "/llms.txt",
        icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => {
          onClose();
          window.open("/llms.txt", "_blank", "noopener,noreferrer");
        },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.slug}`,
        group: "Projects",
        label: `Open ${project.title}`,
        hint: `/projects/${project.slug}`,
        icon: <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => {
          onClose();
          router.push(`/projects/${project.slug}`);
        },
      })),
      {
        id: "action-email",
        group: "Quick Actions",
        label:
          copiedId === "action-email" ? "Copied email!" : "Copy email address",
        hint: PROFILE.email,
        icon:
          copiedId === "action-email" ? (
            <Check className="h-3.5 w-3.5 text-status" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          ),
        action: () => copyAndFeedback("action-email", PROFILE.email),
      },
      {
        id: "action-theme",
        group: "Quick Actions",
        label: "Toggle Light / Dark theme",
        hint: "Theme",
        icon: <Moon className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => {
          toggleSiteTheme();
          onClose();
        },
      },
      {
        id: "ext-gmail",
        group: "Links",
        label: "Send Email",
        hint: PROFILE.email,
        icon: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
        action: () => {
          onClose();
          if (isMobileDevice()) {
            window.location.href = `mailto:${PROFILE.email}`;
          } else {
            window.open(
              getGmailComposeUrl(PROFILE.email),
              "_blank",
              "noopener,noreferrer"
            );
          }
        },
      },
      {
        id: "ext-github",
        group: "Links",
        label: "Open GitHub profile",
        hint: PROFILE.githubDisplay,
        icon: <GitHubIcon className="h-3.5 w-3.5" />,
        action: () => {
          onClose();
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "ext-linkedin",
        group: "Links",
        label: "Open LinkedIn profile",
        hint: PROFILE.linkedinDisplay,
        icon: <LinkedInIcon className="h-3.5 w-3.5" />,
        action: () => {
          onClose();
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "ext-x",
        group: "Links",
        label: "Open X profile",
        hint: PROFILE.xDisplay,
        icon: <XIcon className="h-3.5 w-3.5" />,
        action: () => {
          onClose();
          window.open(PROFILE.x, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [copiedId, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      setQuery("");
      setSelectedIndex(0);
      inputRef.current?.focus();
    }, 20);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (event.key === "Enter" && filtered[safeIndex]) {
        event.preventDefault();
        filtered[safeIndex].action();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, safeIndex, onClose]);

  return (
    <MotionProvider>
      <AnimatePresence>
      {open && (
        <m.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-xs"
          onClick={onClose}
        >
          <m.div
            key="cmd-dialog"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-fg-faint" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command, project, or section..."
                className="w-full bg-transparent text-sm text-fg placeholder:text-fg-faint focus:outline-none"
              />
              <kbd className="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-faint">
                ESC
              </kbd>
            </div>

            <div className="no-scrollbar max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-fg-faint">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? "bg-surface-subtle text-fg"
                          : "text-fg-muted hover:text-fg"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-fg-faint">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {item.hint && (
                        <span className="font-mono text-[11px] text-fg-faint">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </m.div>
        </m.div>
      )}
      </AnimatePresence>
    </MotionProvider>
  );
}
