"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export const HOME_SCROLL_STORAGE_KEY = "portfolio:home-scroll";
export const LEFT_HOME_STORAGE_KEY = "portfolio:left-home";

function getNavigationType(): string | undefined {
  const entry = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  return entry?.type;
}

function readSavedHomeScroll(): number | null {
  try {
    if (sessionStorage.getItem(LEFT_HOME_STORAGE_KEY) !== "1") {
      return null;
    }
    const raw = sessionStorage.getItem(HOME_SCROLL_STORAGE_KEY);
    if (raw === null) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function persistHomeScroll(y: number, leftHome = false) {
  try {
    sessionStorage.setItem(
      HOME_SCROLL_STORAGE_KEY,
      String(Math.max(0, Math.round(y)))
    );
    if (leftHome) {
      sessionStorage.setItem(LEFT_HOME_STORAGE_KEY, "1");
    }
  } catch {
    // Ignore storage restrictions
  }
}

function clearLeftHomeFlag() {
  try {
    sessionStorage.removeItem(LEFT_HOME_STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function stripHomeUrlHash() {
  if (window.location.pathname === "/" && window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
}

/** Returns true once `window.scrollY` exceeds `threshold` pixels via a passive scroll listener. */
export function useScrollThreshold(threshold: number): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const update = () => {
      const next = window.scrollY > threshold;
      setPassed((prev) => (prev === next ? prev : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return passed;
}

function scrollInstantTo(y: number) {
  window.scrollTo({
    top: y,
    left: 0,
    behavior: "instant" as ScrollBehavior,
  });
}

/**
 * Ensures Home (`/`) always starts at the top on refresh/fresh load,
 * while restoring the exact scroll offset when navigating back from subpages.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const lastHomeYRef = useRef<number>(0);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const syncHomeScroll = () => {
      if (window.location.pathname !== "/") return;
      lastHomeYRef.current = window.scrollY;
    };

    window.addEventListener("scroll", syncHomeScroll, { passive: true });
    document.addEventListener("pointerdown", syncHomeScroll, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", syncHomeScroll);
      document.removeEventListener("pointerdown", syncHomeScroll, {
        capture: true,
      });
    };
  }, []);

  useLayoutEffect(() => {
    const prev = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    // Leaving Home for another route (e.g. /resume or /projects/[slug])
    if (prev === "/" && pathname !== "/") {
      persistHomeScroll(lastHomeYRef.current, true);
      return;
    }

    // Returning to Home from an in-app subpage
    if (prev !== null && prev !== "/" && pathname === "/") {
      const savedY = readSavedHomeScroll();
      stripHomeUrlHash();

      if (savedY !== null) {
        lastHomeYRef.current = savedY;
        scrollInstantTo(savedY);
        const raf = requestAnimationFrame(() => {
          scrollInstantTo(savedY);
          clearLeftHomeFlag();
        });
        return () => cancelAnimationFrame(raf);
      }

      lastHomeYRef.current = 0;
      scrollInstantTo(0);
      return;
    }

    // Initial full document mount on Home
    if (prev === null && pathname === "/") {
      const navType = getNavigationType();
      stripHomeUrlHash();

      if (navType === "back_forward") {
        const savedY = readSavedHomeScroll();
        if (savedY !== null) {
          lastHomeYRef.current = savedY;
          scrollInstantTo(savedY);
          const raf = requestAnimationFrame(() => {
            scrollInstantTo(savedY);
            clearLeftHomeFlag();
          });
          return () => cancelAnimationFrame(raf);
        }
      }

      clearLeftHomeFlag();
      lastHomeYRef.current = 0;
      scrollInstantTo(0);
    }
  }, [pathname]);

  return null;
}
