"use client";

import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "./Navbar";
import { ScrollToTop } from "./ScrollToTop";

const CommandPalette = dynamic(
  () => import("./CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

export function PortfolioClient({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [hasOpenedCommand, setHasOpenedCommand] = useState(false);

  const openCommandPalette = () => {
    setHasOpenedCommand(true);
    setCommandOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setHasOpenedCommand(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar onOpenCommand={openCommandPalette} />

      <main className="mx-auto max-w-4xl px-4 sm:px-8">{children}</main>

      <ScrollToTop />

      {hasOpenedCommand && (
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />
      )}
    </div>
  );
}
