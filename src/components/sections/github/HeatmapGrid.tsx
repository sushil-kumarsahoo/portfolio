"use client";

import { type CSSProperties, useMemo, useState } from "react";
import type { ContributionDay } from "@/app/api/github-contributions/route";

interface HeatmapGridProps {
  days: ContributionDay[];
  loading: boolean;
  totalContributions: number | null;
  live: boolean;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

function buildPlaceholderDays(): ContributionDay[] {
  const result: ContributionDay[] = [];
  const total = 53 * 7;
  const end = new Date();
  for (let i = total - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    result.push({
      date: d.toISOString().slice(0, 10),
      level: 0,
      count: 0,
    });
  }
  return result;
}

export function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

/**
 * 53-week x 7-day GitHub contribution calendar grid with hover/focus readout.
 */
export function HeatmapGrid({
  days,
  loading,
  totalContributions,
  live,
}: HeatmapGridProps) {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const normalizedDays = useMemo(() => {
    if (days.length > 0) return days;
    return buildPlaceholderDays();
  }, [days]);

  const { weeks, monthLabels } = useMemo(() => {
    const firstDate = new Date(`${normalizedDays[0].date}T00:00:00`);
    const leadingEmpty = Number.isNaN(firstDate.getTime())
      ? 0
      : firstDate.getDay();

    const padded: (ContributionDay | null)[] = [
      ...Array<null>(leadingEmpty).fill(null),
      ...normalizedDays,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, weekIndex) => {
      const firstValid = week.find((d): d is ContributionDay => d !== null);
      if (!firstValid) return;
      const month = Number.parseInt(firstValid.date.slice(5, 7), 10) - 1;
      if (month !== lastMonth && month >= 0 && month < 12) {
        if (weekIndex < groupedWeeks.length - 2) {
          if (
            labels.length === 1 &&
            labels[0].weekIndex === 0 &&
            weekIndex < 3
          ) {
            labels.pop();
          }
          if (
            labels.length === 0 ||
            weekIndex - labels[labels.length - 1].weekIndex >= 3
          ) {
            labels.push({ weekIndex, label: MONTHS[month] });
          }
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [normalizedDays]);

  return (
    <div className="space-y-3">
      <div className="no-scrollbar overflow-x-auto py-0.5 sm:overflow-visible">
        <div
          className="inline-block min-w-full sm:block sm:w-full"
          style={{ "--weeks": weeks.length } as CSSProperties}
        >
          {/* Month markers */}
          <div className="mb-1.5 grid auto-cols-[10px] grid-flow-col gap-[2px] sm:grid-cols-[repeat(var(--weeks),minmax(0,1fr))] sm:gap-[3px]">
            {weeks.map((_, weekIdx) => {
              const found = monthLabels.find((m) => m.weekIndex === weekIdx);
              return (
                <span
                  key={weekIdx}
                  className="block h-3 w-0 overflow-visible font-mono text-[9px] leading-none whitespace-nowrap text-fg-faint sm:h-3.5 sm:text-[10px]"
                >
                  {found ? found.label : ""}
                </span>
              );
            })}
          </div>

          {/* Heatmap matrix */}
          <div
            className={`grid auto-cols-[10px] grid-flow-col grid-rows-7 gap-[2px] sm:grid-cols-[repeat(var(--weeks),minmax(0,1fr))] sm:gap-[3px] ${
              loading ? "animate-pulse" : ""
            }`}
          >
            {weeks.flatMap((week, wIdx) =>
              week.map((day, dIdx) => {
                if (!day) {
                  return (
                    <span
                      key={`empty-${wIdx}-${dIdx}`}
                      className="h-[10px] w-[10px] sm:aspect-square sm:h-auto sm:w-full"
                      aria-hidden="true"
                    />
                  );
                }

                const label = `${
                  day.count === 0
                    ? "No contributions"
                    : `${day.count} contribution${day.count === 1 ? "" : "s"}`
                } on ${formatReadableDate(day.date)}`;

                return (
                  <button
                    key={day.date}
                    type="button"
                    title={label}
                    aria-label={label}
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                    className="h-[10px] w-[10px] rounded-[2px] border border-black/[0.04] transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-fg dark:border-white/[0.05] sm:aspect-square sm:h-auto sm:w-full sm:rounded-[3px]"
                  />
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Footer status & legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-fg-faint sm:gap-3 sm:text-xs">
        <span className="font-mono text-[10.5px] sm:text-[11px]">
          {hoveredDay ? (
            <>
              <strong className="font-semibold text-fg">
                {hoveredDay.count === 0
                  ? "No contributions"
                  : `${hoveredDay.count} contribution${
                      hoveredDay.count === 1 ? "" : "s"
                    }`}
              </strong>{" "}
              on {formatReadableDate(hoveredDay.date)}
            </>
          ) : loading ? (
            "Loading contributions..."
          ) : live && totalContributions !== null ? (
            <>
              <strong className="font-semibold text-fg tabular-nums">
                {totalContributions.toLocaleString()}
              </strong>{" "}
              contributions in this period{" "}
              <span className="ml-1 text-fg-faint/80">live</span>
            </>
          ) : (
            "GitHub activity unavailable"
          )}
        </span>

        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              style={{ backgroundColor: LEVEL_COLORS[level] }}
              className="h-[10px] w-[10px] rounded-[2px] border border-black/[0.04] dark:border-white/[0.05]"
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
