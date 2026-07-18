'use client';

import { projects } from '@/config/Projects';
import { Link } from 'next-view-transitions';
import React from 'react';

import { ProjectList } from '../projects/ProjectList';

export default function Projects() {
  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  const dashedLineMaskVertical = {
    maskImage:
      'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <div
      id="projects"
      className="relative z-10 mt-7 flex w-full scroll-mt-24 flex-col"
    >
      {/* Top horizontal line */}
      <div
        className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
        style={dashedLineMask}
      />
      {/* Intersections */}
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />

      {/* Heading Row */}
      <div className="relative mt-1 w-full py-2">
        <h2 className="text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Projects
        </h2>

        {/* Horizontal line below Projects heading */}
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        {/* Intersections */}
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Grid Container */}
      <div className="relative pt-2 pb-2">
        {/* Centered Vertical Dashed Divider */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 hidden w-[1px] bg-black/30 md:block dark:bg-white/20"
          style={dashedLineMaskVertical}
        />
        {/* Top Center Intersection Dot */}
        <div className="corner-dot top-0 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />

        <ProjectList projects={projects.slice(0, 4)} />

        {/* Horizontal Line directly under the projects grid */}
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        {/* Intersections directly under the grid */}
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
        {/* Bottom Center Intersection Dot directly under the grid */}
        <div className="corner-dot bottom-0 left-1/2 hidden -translate-x-1/2 translate-y-1/2 md:block" />
      </div>

      {/* View All Button */}
      <div className="relative z-20 flex justify-center py-4">
        <Link
          href="/projects"
          className="group relative mx-auto block w-fit cursor-pointer transition-all duration-300 active:scale-95"
        >
          {/* Outer border wrapper matching View All style */}
          <div className="pointer-events-none absolute -inset-1 rounded-[9px] border border-black/10 transition-colors duration-300 group-hover:border-black/20 dark:border-white/10 dark:group-hover:border-white/20" />

          <div className="relative flex items-center gap-1.5 rounded-[5px] border border-black/5 bg-zinc-50 px-4 py-2 text-[12px] font-medium text-zinc-500 shadow-sm shadow-black/20 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/10 dark:bg-[#09090b] dark:text-zinc-400 dark:shadow-lg dark:shadow-black/80 dark:hover:bg-[#121214] dark:hover:text-zinc-100">
            <span className="flex items-center gap-1.5">
              View All
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-zinc-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </span>
          </div>
        </Link>
      </div>

      {/* Section bottom boundary dashed border */}
      <div
        className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
        style={dashedLineMask}
      />
      {/* Intersections on the sides */}
      <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
      <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
    </div>
  );
}
