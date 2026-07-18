'use client';

import { useEffect, useState } from 'react';

function TwoDots() {
  return (
    <div className="mx-0.5 flex -translate-x-[2px] flex-col gap-2 sm:mx-1 sm:-translate-x-[3px]">
      <div className="h-[2px] w-[2px] bg-zinc-400 dark:bg-zinc-500"></div>
      <div className="h-[2px] w-[2px] bg-zinc-400 dark:bg-zinc-500"></div>
    </div>
  );
}

export function CurrentTime() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => setTime(new Date()), 0);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => {
      window.clearTimeout(initialTimer);
      clearInterval(timer);
    };
  }, []);

  if (!time) {
    return (
      <div className="flex items-center opacity-0">
        <div
          className="text-[20px] tracking-[0.15em] text-zinc-400 sm:text-[24px] dark:text-zinc-500"
          style={{ fontFamily: '"Doto", monospace', fontWeight: 700 }}
        >
          00.00.00
        </div>
      </div>
    );
  }

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');

  return (
    <div className="flex h-[24px] items-center">
      <div
        className="flex h-full items-center text-[20px] tracking-[0.15em] text-zinc-400 sm:text-[24px] dark:text-zinc-500"
        style={{ fontFamily: '"Doto", monospace', fontWeight: 700 }}
      >
        <span>{hours}</span>
        <TwoDots />
        <span>{minutes}</span>
        <TwoDots />
        <span>{seconds}</span>
      </div>
    </div>
  );
}
