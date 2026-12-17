"use client";

import { ArrowUp } from "lucide-react";
import { useScrollThreshold } from "@/components/layout/ScrollManager";

export function ScrollToTop() {
  const visible = useScrollThreshold(340);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`btn-tactile no-print fixed right-5 bottom-5 z-40 inline-flex h-9 items-center gap-1.5 rounded-lg bg-surface-elevated/90 px-3.5 text-xs font-medium text-fg backdrop-blur-md transition-[opacity,transform,box-shadow] duration-200 sm:right-8 sm:bottom-8 ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-95 opacity-0"
      }`}
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
}
