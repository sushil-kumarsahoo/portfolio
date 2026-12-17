"use client";

import { useSyncExternalStore } from "react";
import { PROFILE } from "@/data/portfolio";

const IST_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function formatCurrentTime() {
  return IST_FORMATTER.format(new Date());
}

function subscribeToMinuteTick(callback: () => void) {
  const intervalId = setInterval(callback, 15_000);
  return () => clearInterval(intervalId);
}

function getServerSnapshot() {
  return "";
}

/**
 * Hydration-safe live local time display in the portfolio owner's timezone.
 */
export function LocalTime({
  prefix,
  prefixClassName,
}: {
  prefix?: string;
  prefixClassName?: string;
}) {
  const time = useSyncExternalStore(
    subscribeToMinuteTick,
    formatCurrentTime,
    getServerSnapshot
  );

  if (!time) return null;

  return (
    <span className="tabular-nums">
      {prefix ? (
        <span aria-hidden="true" className={prefixClassName}>
          {prefix}
        </span>
      ) : null}
      {time} {PROFILE.timezoneLabel}
    </span>
  );
}
