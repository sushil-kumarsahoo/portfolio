import { SKILL_GROUPS } from "@/data/portfolio";
import { SkillMonoIcon } from "@/components/ui/TechIcons";

const ALL_SKILLS = (() => {
  const items = SKILL_GROUPS.flatMap((group) => group.items);
  const linuxIdx = items.indexOf("Linux");
  const actionsIdx = items.indexOf("GitHub Actions");
  if (linuxIdx !== -1 && actionsIdx !== -1) {
    [items[linuxIdx], items[actionsIdx]] = [items[actionsIdx], items[linuxIdx]];
  }
  return items;
})();

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border py-8 sm:py-12">
      <div className="mb-4 border-b border-border/70 pb-2.5 sm:mb-5 sm:pb-3">
        <h2 className="text-lg font-semibold tracking-[-0.025em] text-fg sm:text-2xl">
          Skills
        </h2>
      </div>

      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {ALL_SKILLS.map((skill) => (
          <span
            key={skill}
            className="inline-flex grow items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-fg transition-[border-color] hover:border-border-strong sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[13px]"
          >
            <SkillMonoIcon
              name={skill}
              className="h-3.5 w-3.5 shrink-0 text-fg/80 sm:h-[15px] sm:w-[15px]"
            />
            <span>{skill}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
