"use client";

import { useMemo, useState } from "react";
import type { ContributionDay } from "@/app/api/github-contributions/route";

interface HeatmapGridProps {
  days: ContributionDay[];
  loading: boolean;
}

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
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

function formatReadableDate(isoDate: string): string {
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
export function HeatmapGrid({ days, loading }: HeatmapGridProps) {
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
        labels.push({ weekIndex, label: MONTHS[month] });
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [normalizedDays]);

  return (
    <div className="space-y-3">
      <div className="no-scrollbar overflow-x-auto pb-1">
        <div className="inline-block min-w-full">
          {/* Month markers */}
          <div className="mb-1.5 ml-8 grid auto-cols-[12px] grid-flow-col gap-[3px]">
            {weeks.map((_, weekIdx) => {
              const found = monthLabels.find((m) => m.weekIndex === weekIdx);
              return (
                <span
                  key={weekIdx}
                  className="font-mono text-[10px] leading-none text-fg-faint"
                >
                  {found ? found.label : ""}
                </span>
              );
            })}
          </div>

          <div className="flex gap-2">
            {/* Weekday labels */}
            <div className="grid grid-rows-7 gap-[3px] pr-1">
              {WEEKDAY_LABELS.map((day, idx) => (
                <span
                  key={idx}
                  className="flex h-[12px] items-center font-mono text-[10px] leading-none text-fg-faint"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Heatmap matrix */}
            <div
              className={`grid auto-cols-[12px] grid-flow-col grid-rows-7 gap-[3px] ${
                loading ? "animate-pulse" : ""
              }`}
            >
              {weeks.flatMap((week, wIdx) =>
                week.map((day, dIdx) => {
                  if (!day) {
                    return (
                      <span
                        key={`empty-${wIdx}-${dIdx}`}
                        className="h-[12px] w-[12px]"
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
                      className="h-[12px] w-[12px] rounded-[3px] border border-black/[0.04] transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-fg dark:border-white/[0.05]"
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer status & legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs text-fg-faint">
        <span className="font-mono text-[11px]">
          {hoveredDay ? (
            <>
              <strong className="font-medium text-fg">
                {hoveredDay.count === 0
                  ? "No contributions"
                  : `${hoveredDay.count} contribution${
                      hoveredDay.count === 1 ? "" : "s"
                    }`}
              </strong>{" "}
              on {formatReadableDate(hoveredDay.date)}
            </>
          ) : (
            "Hover any square to inspect daily activity"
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
