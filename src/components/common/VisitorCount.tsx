'use client';

import { Eye } from 'lucide-react';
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
      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 tabular-nums dark:text-zinc-400"
      title={
        visitors === null
          ? 'Visitor count unavailable'
          : 'Production visitors from Vercel Web Analytics'
      }
    >
      <Eye className="size-3.5 stroke-[1.5]" aria-hidden="true" />
      <span className="sr-only">Visitors:</span>
      <span className="font-medium tracking-[-0.02em] text-zinc-800 dark:text-zinc-200">
        {visitors === null ? '\u2014' : visitors.toLocaleString()}
      </span>
    </span>
  );
}
