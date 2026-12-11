"use client";

import { useEffect, useState } from "react";
import type { ContributionDay } from "@/app/api/github-contributions/route";
import { PROFILE } from "@/data/portfolio";
import { ScrollCard } from "@/components/ui/MotionPrimitives";
import { HeatmapGrid, formatReadableDate } from "./HeatmapGrid";

interface ContributionState {
  loading: boolean;
  available: boolean;
  totalContributions: number | null;
  days: ContributionDay[];
}

export function GitHubHeatmapSection() {
  const [state, setState] = useState<ContributionState>({
    loading: true,
    available: false,
    totalContributions: null,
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

  const dateRange =
    state.days.length >= 2
      ? `${formatReadableDate(state.days[0].date)} - ${formatReadableDate(
          state.days[state.days.length - 1].date
        )}`
      : null;

  return (
    <section id="activity" className="border-b border-border py-8 sm:py-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 sm:mb-5">
        <h2 className="text-lg font-semibold tracking-[-0.025em] text-fg sm:text-2xl">
          GitHub Activity
        </h2>
        {dateRange && (
          <span className="font-mono text-[11px] text-fg-faint tabular-nums sm:text-xs">
            {dateRange}
          </span>
        )}
      </div>

      <ScrollCard>
        <HeatmapGrid
          days={state.days}
          loading={state.loading}
          totalContributions={state.totalContributions}
          live={state.available}
        />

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
      </ScrollCard>
    </section>
  );
}
