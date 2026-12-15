import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export const dynamic = "force-dynamic";

export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
}

const VALID_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

function parseTooltipCounts(html: string): Map<string, number> {
  const counts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip\b[^>]*\bfor=["']([^"']+)["'][^>]*>([\s\S]*?)<\/tool-tip>/gi;

  let match: RegExpExecArray | null;
  while ((match = tooltipRegex.exec(html)) !== null) {
    const [, cellId, rawText] = match;
    const text = rawText.trim();
    const numMatch = text.match(/^([\d,]+)\s+contribution/i);
    if (numMatch) {
      counts.set(cellId, Number.parseInt(numMatch[1].replace(/,/g, ""), 10));
    } else {
      counts.set(cellId, 0);
    }
  }

  return counts;
}

function parseTotalHeading(html: string): number | null {
  const headingMatch = html.match(
    /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  if (!headingMatch) return null;
  return Number.parseInt(headingMatch[1].replace(/,/g, ""), 10);
}

function computeCurrentStreak(days: ContributionDay[]): number {
  if (days.length === 0) return 0;
  let streak = 0;

  // Start from the latest day; allow today (last index) to still be 0 if yesterday was active
  let idx = days.length - 1;
  if (days[idx].count === 0 && days[idx].level === 0 && idx > 0) {
    idx -= 1;
  }

  while (idx >= 0 && (days[idx].count > 0 || days[idx].level > 0)) {
    streak += 1;
    idx -= 1;
  }

  return streak;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requestedUsername = searchParams.get("username") ?? PROFILE.githubUsername;

  if (!VALID_USERNAME_RE.test(requestedUsername)) {
    return NextResponse.json(
      { available: false, error: "Invalid GitHub username", days: [] },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://github.com/users/${requestedUsername}/contributions`,
      {
        next: { revalidate: 60 },
        headers: {
          "User-Agent": "portfolio-github-heatpad",
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json({
        available: false,
        username: requestedUsername,
        days: [],
      });
    }

    const html = await response.text();
    const tooltipCounts = parseTooltipCounts(html);

    const tdRegex = /<td\b([^>]*)>/gi;
    const days: ContributionDay[] = [];
    let tdMatch: RegExpExecArray | null;

    while ((tdMatch = tdRegex.exec(html)) !== null) {
      const attrs = tdMatch[1];
      const dateMatch = attrs.match(/\bdata-date=["'](\d{4}-\d{2}-\d{2})["']/i);
      if (!dateMatch) continue;

      const levelMatch = attrs.match(/\bdata-level=["']([0-4])["']/i);
      const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);

      const date = dateMatch[1];
      const level = (levelMatch ? Number.parseInt(levelMatch[1], 10) : 0) as
        | 0
        | 1
        | 2
        | 3
        | 4;
      const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0;

      days.push({ date, level, count });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));

    const sumFromTooltips = days.reduce((sum, d) => sum + d.count, 0);
    const totalFromHeading = parseTotalHeading(html);
    const totalContributions = totalFromHeading ?? sumFromTooltips;
    const activeDays = days.filter((d) => d.count > 0 || d.level > 0).length;
    const currentStreak = computeCurrentStreak(days);

    return NextResponse.json(
      {
        available: days.length > 0,
        username: requestedUsername,
        totalContributions,
        activeDays,
        currentStreak,
        days,
      },
      {
        headers: {
          "Cache-Control":
            "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch {
    return NextResponse.json({
      available: false,
      username: requestedUsername,
      days: [],
    });
  }
}
