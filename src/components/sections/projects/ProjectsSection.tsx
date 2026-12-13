import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="work" className="border-b border-border pt-5 pb-8 sm:pt-7 sm:pb-10">
      <SectionHeader
        eyebrow="Selected Work"
        title="Projects"
        description="Select a project to inspect features, architecture & implementation"
        className="mb-4 sm:mb-4"
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-2 sm:gap-y-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
