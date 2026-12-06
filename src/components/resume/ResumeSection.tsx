import type { ReactNode } from "react";

interface ResumeSectionProps {
  title: string;
  children: ReactNode;
  bordered?: boolean;
}

export function ResumeSection({
  title,
  children,
  bordered = true,
}: ResumeSectionProps) {
  return (
    <section
      className={bordered ? "border-b border-border py-5" : "pt-5"}
    >
      <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-fg-faint">
        {title}
      </h2>
      {children}
    </section>
  );
}
