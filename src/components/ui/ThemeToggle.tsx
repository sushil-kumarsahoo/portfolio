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

let themeFrameId = 0;

export function toggleSiteTheme() {
  const root = document.documentElement;
  const nextIsDark = !root.classList.contains("dark");
  cancelAnimationFrame(themeFrameId);
  root.classList.add("theme-switching");
  root.classList.toggle("dark", nextIsDark);
  void getComputedStyle(root).backgroundColor;
  themeFrameId = requestAnimationFrame(() => {
    themeFrameId = requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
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
