"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FileText, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import { EASE_EDITORIAL } from "@/components/ui/MotionPrimitives";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

function useIstClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatIst = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    const immediate = setTimeout(() => setTime(formatIst()), 0);
    const timer = setInterval(() => setTime(formatIst()), 30_000);

    return () => {
      clearTimeout(immediate);
      clearInterval(timer);
    };
  }, []);

  return time;
}

export function Hero() {
  const istTime = useIstClock();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-border pt-12 pb-12 sm:pt-16 sm:pb-14"
    >
      <motion.div style={{ y: parallaxY, opacity: parallaxOpacity }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="mb-7 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
            <span className="relative flex h-2 w-2">
              <span className="bg-status absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
              <span className="bg-status relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs text-fg-faint">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            {istTime && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {istTime} {PROFILE.timezoneLabel}
                </span>
              </>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6"
        >
          <ProfileAvatar size="lg" priority />

          <div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl sm:leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="mt-2 font-mono text-sm text-fg-muted sm:text-base">
              {PROFILE.role}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_EDITORIAL }}
        >
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {PROFILE.summary}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-faint sm:text-[15px]">
            {PROFILE.secondarySummary}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: EASE_EDITORIAL }}
          className="mt-8 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <CopyButton
              value={PROFILE.email}
              label={PROFILE.email}
              copiedLabel="Email copied"
              fallbackHref={`mailto:${PROFILE.email}`}
              icon={
                <Mail
                  className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:scale-105 group-hover:text-fg"
                  aria-hidden="true"
                />
              }
              variant="primary"
            />

            <Link
              href="/resume"
              className="btn-tactile group inline-flex h-9 items-center gap-2 rounded-[10px] px-4 text-[13px] font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-10 sm:text-sm"
            >
              <FileText
                className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:scale-105 group-hover:text-fg"
                aria-hidden="true"
              />
              <span>Read CV</span>
            </Link>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-fg-muted">Socials</p>
            <div className="flex flex-wrap items-center gap-2">
              <ExternalLinkPill
                href={PROFILE.github}
                label="GitHub"
                size="sm"
                icon={<GitHubIcon className="h-3.5 w-3.5" />}
              />

              <ExternalLinkPill
                href={PROFILE.linkedin}
                label="LinkedIn"
                size="sm"
                icon={<LinkedInIcon className="h-3.5 w-3.5" />}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
