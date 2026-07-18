'use client';

import { usePathname } from 'next/navigation';

export default function GlobalGuidelines() {
  const pathname = usePathname();
  if (pathname === '/links') return null;

  const dashedLineMaskVertical = {
    maskImage:
      'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <div className="pointer-events-none fixed top-0 right-0 bottom-0 left-0 z-30 mx-auto hidden max-w-3xl md:block">
      <div
        className="absolute top-0 bottom-0 left-0 z-10 w-0 border-r border-black/30 dark:border-white/[0.15]"
        style={dashedLineMaskVertical}
      />
      <div
        className="absolute top-0 right-0 bottom-0 z-10 w-0 border-r border-black/30 dark:border-white/[0.15]"
        style={dashedLineMaskVertical}
      />
    </div>
  );
}
