"use client";

import { useEffect, useState } from "react";
import type { ContributionDay } from "@/app/api/github-contributions/route";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ExternalLinkPill } from "@/components/ui/ExternalLinkPill";
import { ScrollCard } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HeatmapGrid } from "./HeatmapGrid";

interface ContributionState {
  loading: boolean;
  available: boolean;
  totalContributions: number | null;
  activeDays: number | null;
  currentStreak: number | null;
  days: ContributionDay[];
}

export function GitHubHeatmapSection() {
  const [state, setState] = useState<ContributionState>({
    loading: true,
    available: false,
    totalContributions: null,
    activeDays: null,
    currentStreak: null,
    days: [],
  });

  useEffect(() => {
    let cancelled = false;

    async function loadContributions() {
      try {
        const res = await fetch(
          `/api/github-contributions?username=${encodeURIComponent(
            PROFILE.githubUsername
          )}`
        );
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (cancelled) return;

        setState({
          loading: false,
          available: Boolean(data.available),
          totalContributions:
            typeof data.totalContributions === "number"
              ? data.totalContributions
              : null,
          activeDays:
            typeof data.activeDays === "number" ? data.activeDays : null,
          currentStreak:
            typeof data.currentStreak === "number" ? data.currentStreak : null,
          days: Array.isArray(data.days) ? data.days : [],
        });
      } catch {
        if (cancelled) return;
        setState((prev) => ({ ...prev, loading: false, available: false }));
      }
    }

    loadContributions();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = [
    {
      label: "Last Year",
      value:
        state.available && state.totalContributions !== null
          ? `${state.totalContributions.toLocaleString()} commits`
          : "—",
    },
    {
      label: "Active Days",
      value:
        state.available && state.activeDays !== null
          ? `${state.activeDays} days`
          : "—",
    },
    {
      label: "Current Streak",
      value:
        state.available && state.currentStreak !== null
          ? `${state.currentStreak} day${state.currentStreak === 1 ? "" : "s"}`
          : "—",
    },
  ];

  return (
    <section id="activity" className="border-b border-border py-14 sm:py-16">
      <SectionHeader
        eyebrow="Open Source & Activity"
        title="GitHub Contributions"
        rightSlot={
          <ExternalLinkPill
            href={PROFILE.github}
            label={`@${PROFILE.githubUsername}`}
            icon={<GitHubIcon className="h-3.5 w-3.5" />}
            size="sm"
          />
        }
      />

      <ScrollCard>
        <div className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6">
          <div className="mb-5 grid grid-cols-3 gap-4 border-b border-border pb-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-faint sm:text-[11px]">
                  {stat.label}
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-fg tabular-nums sm:text-base">
                  {state.loading ? "Loading..." : stat.value}
                </div>
              </div>
            ))}
          </div>

          <HeatmapGrid days={state.days} loading={state.loading} />

          {!state.loading && !state.available && (
            <p className="mt-3 font-mono text-[11px] text-fg-faint">
              Live contribution data could not be loaded right now — view full
              activity directly on{" "}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border underline-offset-4 hover:text-fg"
              >
                {PROFILE.githubDisplay}
              </a>
              .
            </p>
          )}
        </div>
      </ScrollCard>
    </section>
  );
}
