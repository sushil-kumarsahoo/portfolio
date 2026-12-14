import { PortfolioClient } from "@/components/layout/PortfolioClient";
import { ContactFooter } from "@/components/sections/contact/ContactFooter";
import { GitHubHeatmapSection } from "@/components/sections/github/GitHubHeatmapSection";
import { Hero } from "@/components/sections/hero/Hero";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";

export default function HomePage() {
  return (
    <PortfolioClient>
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <GitHubHeatmapSection />
      <ContactFooter />
    </PortfolioClient>
  );
}
