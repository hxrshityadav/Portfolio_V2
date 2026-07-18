import { ArrowRight } from 'lucide-react';
import { Link } from 'next-view-transitions';
import React from 'react';

const setup = [
  {
    name: 'Gears Used',
    description: 'Productivity tools and gear I use to get my work done.',
    href: '/gears',
  },
];

const dashedLineMask = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

export default function Setup() {
  return (
    <section id="setup" className="relative z-10 w-full scroll-mt-24">
      <div className="relative py-2">
        <h2 className="text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Setup
        </h2>
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-px border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
      </div>

      {setup.map((item) => (
        <Link
          className="group relative flex items-center justify-between gap-6 rounded-none border-0 bg-transparent py-2.5 shadow-none"
          href={item.href}
          key={item.name}
        >
          <div className="min-w-0">
            <h3 className="font-mono text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {item.name}
            </h3>
            <p className="mt-1 font-mono text-sm text-zinc-500 dark:text-zinc-500">
              {item.description}
            </p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:text-zinc-600 dark:group-hover:text-zinc-200" />
        </Link>
      ))}
    </section>
  );
}
