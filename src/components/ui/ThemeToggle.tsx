"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

let cleanupTimeoutId: ReturnType<typeof setTimeout> | undefined;
let activeStyleEl: HTMLStyleElement | null = null;

export function toggleSiteTheme() {
  const root = document.documentElement;
  const nextIsDark = !root.classList.contains("dark");

  if (cleanupTimeoutId !== undefined) {
    clearTimeout(cleanupTimeoutId);
  }
  activeStyleEl?.remove();

  // Disable all CSS transitions across the document until the next rendered frame completes.
  const style = document.createElement("style");
  style.appendChild(
    document.createTextNode(
      "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
    )
  );
  document.head.appendChild(style);
  activeStyleEl = style;

  root.classList.toggle("dark", nextIsDark);

  // Force full body style & layout flush while transition: none is active.
  void window.getComputedStyle(document.body).backgroundColor;
  void document.body.offsetHeight;

  requestAnimationFrame(() => {
    cleanupTimeoutId = setTimeout(() => {
      if (activeStyleEl === style) {
        style.remove();
        activeStyleEl = null;
      }
    }, 1);
  });

  try {
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getIsDarkSnapshot,
    getServerSnapshot
  );

  return (
    <button
      type="button"
      onClick={toggleSiteTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to white theme" : "Switch to dark mode"}
      className="btn-tactile inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
