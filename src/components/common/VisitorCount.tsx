'use client';

import React, { useEffect, useState } from 'react';

export default function VisitorCount() {
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/visitors', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Visitor count unavailable');
        return response.json();
      })
      .then((data: { visitors?: number }) => {
        if (typeof data.visitors === 'number') setVisitors(data.visitors);
      })
      .catch(() => undefined);

    return () => controller.abort();
  }, []);

  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={
        visitors === null
          ? 'Visitor count unavailable'
          : 'Production visitors from Vercel Web Analytics'
      }
    >
      <span
        className="size-1.5 rounded-full bg-emerald-500"
        aria-hidden="true"
      />
      <span>Visitors</span>
      <span className="font-semibold text-zinc-700 dark:text-zinc-300">
        {visitors === null ? '\u2014' : visitors.toLocaleString()}
      </span>
    </span>
  );
}
