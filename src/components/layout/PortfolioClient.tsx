"use client";

import { useEffect, useState } from "react";
import { ParallaxGlow, ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { ContactFooter } from "@/components/sections/contact/ContactFooter";
import { EducationSection } from "@/components/sections/education/EducationSection";
import { GitHubHeatmapSection } from "@/components/sections/github/GitHubHeatmapSection";
import { Hero } from "@/components/sections/hero/Hero";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";
import { CommandPalette } from "./CommandPalette";
import { Navbar } from "./Navbar";
import { ScrollToTop } from "./ScrollToTop";

export function PortfolioClient() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <ScrollProgressBar />
      <ParallaxGlow />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="mx-auto max-w-4xl px-5 sm:px-8">
        <Hero />
        <ProjectsSection />
        <SkillsSection />
        <GitHubHeatmapSection />
        <EducationSection />
        <ContactFooter />
      </main>

      <ScrollToTop />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
