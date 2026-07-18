'use client';

import React from 'react';

import Java from '../technologies/Java';

const skills = [
  { name: 'Java', icon: 'java', custom: <Java /> },
  { name: 'Spring Boot', icon: 'springboot' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Vercel', icon: 'vercel' },
  { name: 'SupaBase', icon: 'supabase' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'kubernetes' },
  { name: 'GSAP', icon: 'greensock' },
  { name: 'Figma', icon: 'figma' },
  { name: 'SQL', icon: 'sqlite' },
  { name: 'Shadcn', icon: 'shadcnui' },
  { name: 'Framer Motion', icon: 'framer' },
  { name: 'Postman', icon: 'postman' },
  { name: 'Python', icon: 'python' },
  { name: 'Linux', icon: 'linux' },
];

export default function Skills() {
  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <div
      id="skills"
      className="relative z-10 flex w-full scroll-mt-24 flex-col"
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
          Skills & Technologies
        </h2>

        {/* Horizontal line below Skills heading */}
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        {/* Intersections */}
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Grid Content */}
      <div className="relative w-full py-4">
        <div className="flex w-full flex-wrap justify-center gap-2">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex grow cursor-default items-center justify-center gap-2 rounded-[6px] border border-black/30 bg-zinc-50 px-3 py-1.5 transition-colors duration-200 hover:bg-zinc-100 dark:border-white/[0.15] dark:bg-[#0a0a0a] dark:hover:bg-[#121214]"
            >
              {skill.custom ? (
                <div className="flex h-3.5 w-3.5 items-center justify-center text-[#71717a]">
                  {skill.custom}
                </div>
              ) : (
                <img
                  src={`https://cdn.simpleicons.org/${skill.icon}/71717a`}
                  alt={skill.name}
                  width={14}
                  height={14}
                  loading="lazy"
                  decoding="async"
                  className="h-3.5 w-3.5 opacity-80"
                />
              )}
              <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
