'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { CommandMenu } from './command-menu';
import { ThemeToggleButton } from './common/ThemeSwitch';

const dashedH = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

const dashedV = {
  maskImage:
    'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
};

export function TopNavbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 },
    );
    const sections = ['projects', 'blogs', 'opensource', 'skills'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = [
    { name: 'Resume', href: '/resume', id: 'resume' },
    { name: 'Projects', href: '/#projects', id: 'projects' },
    { name: 'Blog', href: '/#blogs', id: 'blogs' },
  ];

  return (
    /*
      Outer container: Sticky top-0, full screen width.
      Has an opaque bg-background to mask out any scrolled content from appearing above or to the left/right of the navbar.
    */
    <>
      {/* Blocker overlay at the very top of the screen to mask scrolled content in the 3px spacer */}
      <div className="bg-background fixed top-0 right-0 left-0 z-[100] h-[3px]" />

      <nav
        className="bg-background fixed right-0 left-0 z-[100] w-full border-none select-none"
        style={{ top: '3px' }}
      >
        {/*
        Inner container matching the page content width (max-w-3xl).
        Total height is 52px (4px top spacer + 48px navbar h-12).
      */}
        <div className="relative mx-auto h-[48px] max-w-3xl">
          {/*
          Navbar box: positioned at top-0 and height 48px (h-12).
        */}
          <div className="absolute top-0 right-4 left-4 h-12 md:right-0 md:left-0">
            {/* â”€â”€ Dashed top border (full bleed / very long) â”€â”€ */}
            <div
              className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
              style={dashedH}
            />

            {/* â”€â”€ Dashed bottom border (full bleed / very long) â”€â”€ */}
            <div
              className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
              style={dashedH}
            />

            {/* â”€â”€ Dashed left border â”€â”€ */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-0 border-l border-black/30 md:block dark:border-white/[0.15]"
              style={dashedV}
            />

            {/* â”€â”€ Dashed right border â”€â”€ */}
            <div
              className="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-0 border-r border-black/30 md:block dark:border-white/[0.15]"
              style={dashedV}
            />

            {/* â”€â”€ 4 Corner dots â”€â”€ */}
            {/* Top-left */}
            <div className="corner-dot top-0 left-0 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
            {/* Top-right */}
            <div className="corner-dot top-0 right-0 hidden translate-x-1/2 -translate-y-1/2 md:block" />
            {/* Bottom-left */}
            <div className="corner-dot bottom-0 left-0 hidden -translate-x-1/2 translate-y-1/2 md:block" />
            {/* Bottom-right */}
            <div className="corner-dot right-0 bottom-0 hidden translate-x-1/2 translate-y-1/2 md:block" />

            {/* Content row */}
            <div className="flex h-full items-center justify-between px-4">
              {/* Left â€” HY monogram */}
              <Link href="/" className="select-none">
                <span
                  className="text-[15px] leading-none font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
                  style={{ fontFamily: 'var(--font-geist-pixel), monospace' }}
                >
                  HY
                </span>
              </Link>

              {/* Right â€” nav links + controls */}
              <div className="flex items-center gap-5">
                {links.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`hidden text-[12px] font-medium tracking-[0.04em] transition-colors duration-200 sm:block ${
                        isActive
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                {/* Divider */}
                <div className="h-3.5 w-px bg-zinc-200 dark:bg-zinc-800" />

                {/* Command search */}
                <CommandMenu />

                {/* Theme */}
                <ThemeToggleButton className="size-[26px] border-0 bg-transparent text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 active:scale-95 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200" />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
