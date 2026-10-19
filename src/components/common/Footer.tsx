'use client';

import { CurrentTime } from '@/components/CurrentTime';
import VisitorCount from '@/components/common/VisitorCount';
import SoftPillButton from '@/components/pixel-perfect/soft-pill-button';
import Github from '@/components/svgs/Github';
import Instagram from '@/components/svgs/Instagram';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';
import Medium from '@/components/svgs/Medium';
import Substack from '@/components/svgs/Substack';
import X from '@/components/svgs/X';
import Youtube from '@/components/svgs/Youtube';
import { footerConfig } from '@/config/Footer';
import { Link } from 'next-view-transitions';
import React from 'react';

const navigateLinks = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'Resume', href: '/resume' },
  { name: 'Projects', href: '/projects' },
  { name: 'Work', href: '/work-experience' },
  { name: 'Journey', href: '/journey' },
  { name: 'Gears', href: '/gears' },
  { name: 'Setup', href: '/setup' },
];

const connectLinks = [
  { name: 'X', href: 'https://x.com/HxrshitYadav', icon: <X /> },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hxrshityadav/',
    icon: <LinkedIn />,
  },
  { name: 'Github', href: 'https://github.com/HxrshitYadav', icon: <Github /> },
  {
    name: 'Medium',
    href: 'https://medium.com/@hxrshityadav',
    icon: <Medium />,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/hxrshityadav',
    icon: <Instagram />,
  },
  {
    name: 'Youtube',
    href: 'https://youtube.com/@hxrshityadav',
    icon: <Youtube />,
  },
  {
    name: 'Substack',
    href: 'https://hxrshit.substack.com/',
    icon: <Substack />,
  },
  { name: 'Email', href: 'mailto:hello@harshityadav.dev', icon: <Mail /> },
];

export default function Footer() {
  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <footer className="relative mx-auto w-full max-w-3xl px-4 pb-12">
      <div
        className="absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
        style={dashedLineMask}
      />
      <div className="corner-dot top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 right-0 translate-x-1/2 -translate-y-1/2" />

      <div className="flex flex-col justify-between gap-10 py-8 sm:flex-row sm:items-start">
        <div className="max-w-lg">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase dark:text-zinc-500">
            Navigate
          </p>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3"
            aria-label="Footer navigation"
          >
            {navigateLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-mono text-[13px] text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="mt-5 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
            <VisitorCount />
          </div>
        </div>

        <div className="shrink-0">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase dark:text-zinc-500">
            Connect
          </p>
          <div className="grid grid-cols-4 gap-2">
            {connectLinks.map((link) => (
              <SoftPillButton
                key={link.name}
                as="a"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                aria-label={link.name}
                title={link.name}
                className="!flex size-11 !items-center !justify-center !rounded-[6px] !border-zinc-200 !bg-zinc-50 !p-0 text-zinc-600 shadow-none hover:!bg-zinc-100 hover:text-zinc-900 dark:!border-zinc-800 dark:!bg-zinc-950 dark:text-zinc-400 dark:hover:!bg-zinc-900 dark:hover:text-zinc-100 [&>span:last-child]:!flex [&>span:last-child]:!size-full [&>span:last-child]:!items-center [&>span:last-child]:!justify-center"
              >
                <span className="flex size-5 items-center justify-center [&_svg]:size-5">
                  {link.icon}
                </span>
              </SoftPillButton>
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex flex-col justify-between gap-4 pt-5 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center dark:text-zinc-500">
        <div
          className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
        <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
        <p>
          &copy; {new Date().getFullYear()} Harshit Yadav. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <CurrentTime />
          <span className="text-zinc-700 dark:text-zinc-700">|</span>
          <span>
            Design &amp; Built by{' '}
            <a
              href="https://x.com/HxrshitYadav"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-900 transition-opacity hover:opacity-75 dark:text-white"
            >
              @HxrshitYadav
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
