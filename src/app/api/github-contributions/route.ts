import { NextResponse } from 'next/server';

const USERNAME = 'HxrshitYadav';
const LEVELS = [
  'NONE',
  'FIRST_QUARTILE',
  'SECOND_QUARTILE',
  'THIRD_QUARTILE',
  'FOURTH_QUARTILE',
] as const;

type Contribution = {
  date: string;
  contributionCount: number;
  contributionLevel: (typeof LEVELS)[number];
};

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getAttribute(tag: string, name: string) {
  return tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
}

function parseContributions(html: string): Contribution[] {
  const counts = new Map<string, number>();

  for (const match of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g,
  )) {
    const count = match[2].match(/([\d,]+) contribution/)?.[1];
    counts.set(match[1], count ? Number(count.replaceAll(',', '')) : 0);
  }

  return Array.from(
    html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*><\/td>/g),
  )
    .map(([tag]) => {
      const date = getAttribute(tag, 'data-date');
      const level = Number(getAttribute(tag, 'data-level'));
      const id = getAttribute(tag, 'id');

      if (!date || !id || level < 0 || level > 4) return null;

      return {
        date,
        contributionCount: counts.get(id) ?? 0,
        contributionLevel: LEVELS[level],
      };
    })
    .filter((item): item is Contribution => item !== null);
}

async function fetchContributionYear(year: number) {
  const url = new URL(`https://github.com/users/${USERNAME}/contributions`);
  url.searchParams.set('from', `${year}-01-01`);
  url.searchParams.set('to', `${year}-12-31`);

  const response = await fetch(url, {
    headers: {
      Accept: 'text/html',
      'User-Agent': 'harshityadav.dev',
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`);
  }

  return parseContributions(await response.text());
}

export async function GET() {
  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);

  try {
    const currentYear = today.getUTCFullYear();
    const yearlyContributions = await Promise.all([
      fetchContributionYear(currentYear - 1),
      fetchContributionYear(currentYear),
    ]);

    const fromDate = formatDate(cutoff);
    const toDate = formatDate(today);
    const contributions = yearlyContributions
      .flat()
      .filter(({ date }) => date >= fromDate && date <= toDate)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (!contributions.length) {
      return NextResponse.json(
        { error: 'GitHub returned no contribution cells.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ contributions });
  } catch {
    return NextResponse.json(
      { error: 'Unable to fetch GitHub contribution data.' },
      { status: 502 },
    );
  }
}
