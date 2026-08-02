'use client';

import { githubConfig } from '@/config/Github';
import Link from 'next/link';
import React, { useEffect, useMemo, useState } from 'react';

import GithubIcon from '../svgs/Github';
import { Button } from '../ui/button';

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type APIItem = {
  date: string;
  contributionCount: number;
  contributionLevel: string;
};

type TooltipState = {
  count: number;
  date: string;
  x: number;
  y: number;
};

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function buildWeeklyGrid(
  days: ContributionDay[],
): { contributionDays: ContributionDay[] }[] {
  if (!days.length) return [];
  const map = new Map(days.map((d) => [d.date, d]));

  // Find Sunday of the first week (Sun = 0)
  const firstDate = new Date(days[0].date + 'T00:00:00');
  const start = new Date(firstDate);
  start.setDate(firstDate.getDate() - firstDate.getDay());

  // Find Saturday of the last week (Sat = 6)
  const lastDate = new Date(days[days.length - 1].date + 'T00:00:00');
  const end = new Date(lastDate);
  end.setDate(lastDate.getDate() + (6 - lastDate.getDay()));

  const weeks: { contributionDays: ContributionDay[] }[] = [];
  let currentWeekDays: ContributionDay[] = [];

  const cur = new Date(start);
  while (cur <= end) {
    const iso = cur.toISOString().split('T')[0];
    const existing = map.get(iso);
    currentWeekDays.push({
      date: iso,
      count: existing ? existing.count : 0,
      level: existing ? existing.level : 0,
    });

    if (cur.getDay() === 6) {
      weeks.push({ contributionDays: currentWeekDays });
      currentWeekDays = [];
    }
    cur.setDate(cur.getDate() + 1);
  }

  // Ensure we display exactly the last 53 weeks (columns)
  if (weeks.length > 53) {
    return weeks.slice(weeks.length - 53);
  }
  return weeks;
}

function filterLastYear(days: ContributionDay[]) {
  const cutoff = new Date();
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  return days.filter((d) => new Date(d.date + 'T00:00:00') >= cutoff);
}

export default function Github() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  // Fetch contributions
  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const res = await fetch('/api/github-contributions');
        if (!res.ok) throw new Error('GitHub contributions unavailable');
        const data = (await res.json()) as { contributions?: unknown[] };
        const flat = (data.contributions ?? []).flat() as APIItem[];
        const valid = flat
          .filter((i) => i?.date && i?.contributionLevel)
          .map((i) => ({
            date: i.date,
            count: i.contributionCount ?? 0,
            level: (LEVEL_MAP[i.contributionLevel as keyof typeof LEVEL_MAP] ??
              0) as ContributionDay['level'],
          }));

        if (!valid.length) {
          setError(true);
          return;
        }

        setTotal(valid.reduce((s, d) => s + d.count, 0));
        setDays(filterLastYear(valid));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, []);

  const graphWeeks = useMemo(() => buildWeeklyGrid(days), [days]);

  const displayMonths = useMemo(() => {
    if (!graphWeeks.length) return MONTH_NAMES;
    const temp: string[] = [];
    let prevMonth = '';
    graphWeeks.forEach((week) => {
      if (week.contributionDays.length > 0) {
        const m =
          MONTH_NAMES[
            new Date(week.contributionDays[0].date + 'T00:00:00').getMonth()
          ];
        if (m !== prevMonth) {
          temp.push(m);
          prevMonth = m;
        }
      }
    });
    return temp;
  }, [graphWeeks]);

  const contributionLevels = useMemo(
    () => [
      { cell: 'bg-zinc-100 dark:bg-zinc-800' },
      { cell: 'bg-zinc-300 dark:bg-zinc-600' },
      { cell: 'bg-zinc-500 dark:bg-zinc-500' },
      { cell: 'bg-zinc-700 dark:bg-zinc-300' },
      { cell: 'bg-zinc-950 dark:bg-zinc-100' },
    ],
    [],
  );

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`));
  };

  const showTooltip = (
    day: ContributionDay,
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltip({
      count: day.count,
      date: formatDate(day.date),
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  const graphStatus = loading
    ? 'Loading GitHub contribution activity'
    : `${total.toLocaleString()} GitHub activities in the last year`;

  return (
    <section
      className="relative z-10 flex w-full scroll-mt-24 flex-col"
      aria-labelledby="github-activity-title"
      aria-describedby="github-activity-summary"
    >
      {/* Top horizontal line */}
      <div
        className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
        style={dashedLineMask}
      />
      {/* Intersections */}
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />

      {/* Heading */}
      <div className="relative mt-1 w-full py-2">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="github-activity-title"
            className="text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
          >
            GitHub Activity
          </h2>
          <p
            className="text-right text-[11px] text-zinc-500 dark:text-zinc-400"
            aria-live="polite"
          >
            {graphStatus}
          </p>
        </div>

        {/* Bottom full-width dashed line under heading */}
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
      </div>

      <p id="github-activity-summary" className="sr-only">
        Calendar heatmap showing daily GitHub contribution counts for{' '}
        {githubConfig.username} over the last year.
      </p>

      {/* Graph Content */}
      <div className="relative flex w-full items-center justify-center py-2.5">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="border-foreground/20 border-t-foreground h-5 w-5 animate-spin rounded-full border-2" />
          </div>
        ) : error || !days.length ? (
          <div className="border-border text-muted-foreground rounded-lg border border-dashed bg-zinc-50/50 p-8 text-center dark:bg-zinc-900/10">
            <div className="bg-muted mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full">
              <GithubIcon className="h-7 w-7" />
            </div>
            <p className="mb-1 text-sm font-medium">
              {githubConfig.errorState.title}
            </p>
            <p className="mb-4 text-xs">
              {githubConfig.errorState.description}
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link
                href={`https://github.com/${githubConfig.username}`}
                className="inline-flex items-center gap-2"
              >
                <GithubIcon className="h-4 w-4" />{' '}
                {githubConfig.errorState.buttonText}
              </Link>
            </Button>
          </div>
        ) : (
          <div className="w-full max-w-[720px]">
            {/* Months labels row */}
            <div className="mb-2 flex w-full justify-between px-0.5 font-mono text-[10px] text-zinc-400 select-none dark:text-zinc-500">
              {displayMonths.map((month, index) => (
                <span key={`${month}-${index}`}>{month}</span>
              ))}
            </div>

            {/* Contribution cells grid */}
            <div
              className="grid grid-cols-[repeat(53,minmax(0,1fr))] gap-x-[2px]"
              role="img"
              aria-label={graphStatus}
            >
              {graphWeeks.map((week, colIndex) => (
                <div key={colIndex} className="flex flex-col gap-[2px]">
                  {week.contributionDays.map((day) => {
                    const color = contributionLevels[day.level];
                    return (
                      <div
                        key={day.date}
                        aria-hidden="true"
                        className={`aspect-square w-full cursor-pointer rounded-[2px] opacity-80 transition-[opacity,transform] outline-none hover:scale-125 hover:opacity-100 dark:opacity-70 dark:hover:opacity-100 ${color.cell}`}
                        onMouseEnter={(event) => showTooltip(day, event)}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend row */}
            <div className="mt-3 flex items-center justify-between gap-3 font-mono select-none">
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Less active
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                {contributionLevels.map((level, index) => (
                  <div
                    key={index}
                    aria-hidden="true"
                    className={`size-2 rounded-[2px] opacity-80 dark:opacity-70 ${level.cell}`}
                  />
                ))}
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  More active
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tooltip */}
        {tooltip && (
          <div
            className="pointer-events-none fixed z-[100] -translate-x-1/2 -translate-y-[calc(100%+8px)] rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-700 shadow-lg shadow-zinc-950/10 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200 dark:shadow-black/40"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.count} contributions on {tooltip.date}
          </div>
        )}
      </div>
    </section>
  );
}
