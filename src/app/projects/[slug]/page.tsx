import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/sections/projects/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: `Project Not Found — ${PROFILE.name}` };
  }

  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <ProjectDetailView
      project={project}
      index={index}
      totalCount={PROJECTS.length}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
