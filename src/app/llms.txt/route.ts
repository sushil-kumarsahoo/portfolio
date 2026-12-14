import { NextResponse } from "next/server";
import { EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${PROFILE.name}`,
    `> ${PROFILE.role} | ${PROFILE.location}`,
    "",
    "## Contact & Links",
    `- Email: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.github}`,
    `- LinkedIn: ${PROFILE.linkedin}`,
    `- X: ${PROFILE.x}`,
    "",
    "## Summary",
    `${PROFILE.summary} ${PROFILE.secondarySummary}`,
    "",
    "## Technical Skills",
    ...SKILL_GROUPS.map((g) => `- ${g.category}: ${g.items.join(", ")}`),
    "",
    "## Projects",
    ...PROJECTS.flatMap((p) => [
      `### ${p.title} — ${p.subtitle} (${p.year})`,
      `Stack: ${p.stack.join(", ")}`,
      ...p.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Education",
    ...EDUCATION.flatMap((e) => [
      `- ${e.degree} — ${e.institution}${e.location ? `, ${e.location}` : ""} (${e.period})${e.metric ? ` | ${e.metric}` : ""}`,
      ...(e.coursework
        ? [`  Relevant Coursework: ${e.coursework.join(", ")}`]
        : []),
    ]),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
