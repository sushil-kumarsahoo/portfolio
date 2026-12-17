import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import { EmailPill } from "@/components/ui/EmailPill";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import { LocalTime } from "@/components/ui/LocalTime";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

const MOBILE_SUMMARY =
  "I build full-stack web applications with a focus on backend engineering and applied AI. I enjoy designing scalable APIs, exploring system design and concurrency, and shipping reliable, production-oriented software.";

const DESKTOP_HIGHLIGHTS = [
  "Backend Engineering and Full-Stack Development",
  "Applied AI",
] as const;

const MOBILE_HIGHLIGHTS = ["backend engineering", "applied AI"] as const;

function HighlightedText({
  text,
  phrases,
}: {
  text: string;
  phrases: readonly string[];
}) {
  const pattern = new RegExp(`(${phrases.join("|")})`, "g");
  const highlightSet = new Set<string>(phrases);

  return (
    <>
      {text.split(pattern).map((part, index) =>
        highlightSet.has(part) ? (
          <strong key={`${index}-${part}`} className="font-semibold text-fg">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function LocationInfo({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={
        mobile
          ? "mt-1 flex flex-wrap items-center gap-x-1 font-mono text-[10px] leading-tight text-fg-faint sm:hidden"
          : "hidden font-mono text-xs text-fg-faint sm:flex sm:flex-col sm:items-end sm:gap-0.5 sm:text-right"
      }
    >
      <span className="inline-flex items-center gap-1 text-fg-muted">
        <MapPin
          className={mobile ? "h-2.5 w-2.5 shrink-0" : "h-3 w-3 shrink-0"}
          aria-hidden="true"
        />
        <span>{PROFILE.location}</span>
      </span>
      <LocalTime prefix={mobile ? "· " : undefined} />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border pt-4 pb-5 sm:pt-10 sm:pb-9"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex items-center gap-3.5 sm:gap-5">
          <ProfileAvatar size="lg" priority />

          <div>
            <h1 className="font-display text-[20px] font-medium leading-[1.2] tracking-[-0.025em] text-fg sm:text-[30px] sm:leading-[1.15]">
              {PROFILE.name}
            </h1>
            <p className="mt-0.5 text-xs text-fg-muted sm:mt-1 sm:text-[15px]">
              {PROFILE.age} · {PROFILE.role}
            </p>
            <LocationInfo mobile />
          </div>
        </div>

        <LocationInfo />
      </div>

      <p className="mt-3.5 text-[12.5px] leading-[1.65] text-fg-muted sm:mt-4 sm:text-[15px] sm:leading-[1.7]">
        <span className="sm:hidden">
          <HighlightedText text={MOBILE_SUMMARY} phrases={MOBILE_HIGHLIGHTS} />
        </span>
        <span className="hidden sm:inline">
          <HighlightedText text={PROFILE.summary} phrases={DESKTOP_HIGHLIGHTS} />
        </span>
      </p>

      <div className="mt-4 flex flex-nowrap items-center gap-1.5 sm:mt-5 sm:flex-wrap sm:gap-2.5">
        <ExternalLinkPill
          href={PROFILE.github}
          label="GitHub"
          size="sm"
          icon={<GitHubIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
        />

        <ExternalLinkPill
          href={PROFILE.linkedin}
          label="LinkedIn"
          size="sm"
          icon={<LinkedInIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
        />

        <ExternalLinkPill
          href={PROFILE.x}
          label="X"
          ariaLabel="Open X profile (@sushilbuilds)"
          size="sm"
          icon={<XIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
        />

        <EmailPill email={PROFILE.email} />
      </div>
    </section>
  );
}
