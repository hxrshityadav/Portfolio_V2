'use client';

import SocialHoverCard from '@/components/pixel-perfect/social-hover-card';
import SoftPillButton from '@/components/pixel-perfect/soft-pill-button';
import Github from '@/components/svgs/Github';
import Instagram from '@/components/svgs/Instagram';
import LinkedIn from '@/components/svgs/LinkedIn';
import Medium from '@/components/svgs/Medium';
import Substack from '@/components/svgs/Substack';
import X from '@/components/svgs/X';
import { heroConfig } from '@/config/Hero';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

const dashedLineMask = {
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

export default function Hero() {
  const { name, avatar } = heroConfig;
  const roles = ['Software Developer', '22 \u2022 Engineer', 'Always Learning'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      2600,
    );
    return () => window.clearInterval(interval);
  }, [roles.length]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[55px] left-1/2 z-0 h-[120px] w-full max-w-3xl -translate-x-1/2 overflow-hidden opacity-40"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '12px 12px',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
            maskComposite: 'intersect',
          }}
        />
      </div>
      <section className="absolute inset-x-0 top-[174px] z-10 mx-auto w-full max-w-3xl px-4 py-3">
        <div
          className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        <div className="corner-dot top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        <div className="corner-dot top-0 right-0 translate-x-1/2 -translate-y-1/2" />
        <div className="corner-dot bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
        <div className="flex items-center gap-4">
          <Image
            src={avatar}
            alt={name}
            width={76}
            height={76}
            priority
            className="size-[76px] shrink-0 rounded-lg border border-zinc-300 object-cover p-1 dark:border-white/20"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="font-heading text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {name}
              </h1>
              <svg
                viewBox="0 0 24 24"
                className="size-5 shrink-0 text-blue-500"
                aria-label="Verified"
              >
                <circle cx="12" cy="12" r="12" fill="currentColor" />
                <path
                  d="m7 12.5 3.3 3.3L17.4 9"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="mt-1 flex h-5 items-center overflow-hidden font-mono text-sm text-zinc-500 dark:text-zinc-400">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-2 flex items-center gap-2 font-mono text-sm text-zinc-500 dark:text-zinc-400">
              <span className="size-2 rounded-full bg-emerald-500" />
              status:{' '}
              <span className="text-zinc-900 dark:text-zinc-100">
                open to work
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

const socialButtonClass = 'px-3 py-1.5 !text-[12px] cursor-pointer';

function SocialButton({
  name,
  href,
  children,
}: {
  name: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <SocialHoverCard socialName={name}>
      <SoftPillButton
        as="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        className={socialButtonClass}
      >
        <div className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
          <span className="size-[14px] shrink-0 transition-transform duration-150 group-hover:scale-110">
            {children}
          </span>
          {name === 'Twitter' ? 'X' : name}
        </div>
      </SoftPillButton>
    </SocialHoverCard>
  );
}

export function HeroDetails() {
  return (
    <section className="relative w-full pb-5">
      <div className="max-w-3xl font-mono text-sm leading-6 text-zinc-600 dark:text-zinc-300">
        <p>Engineer. I build, break, and ship until it works.</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Java, Spring Boot, React, Next.js.</li>
          <li>
            I fix what nobody sees, the stuff that makes it hold up under real
            use.
          </li>
          <li>
            Building{' '}
            <span className="font-bold text-zinc-950 dark:text-white">
              ResuMate
            </span>{' '}
            now, an AI resume builder for people who deserve to sound as good as
            they are.
          </li>
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <SoftPillButton
          as="a"
          href="https://cal.com"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="px-3 py-1.5 !text-[12px]"
        >
          Book an intro call
        </SoftPillButton>
        <SoftPillButton
          as="a"
          href="mailto:hello@harshityadav.dev"
          variant="secondary"
          className="px-3 py-1.5 !text-[12px]"
        >
          Send an email
        </SoftPillButton>
      </div>

      <h2 className="mt-6 mb-2 text-[14px] text-zinc-500">
        Here are my{' '}
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          socials
        </span>
      </h2>
      <div className="flex flex-wrap gap-1.5">
        <SocialButton name="GitHub" href="https://github.com/HxrshitYadav">
          <Github />
        </SocialButton>
        <SocialButton name="Twitter" href="https://x.com/HxrshitYadav">
          <X />
        </SocialButton>
        <SocialButton
          name="LinkedIn"
          href="https://www.linkedin.com/in/hxrshityadav/"
        >
          <LinkedIn />
        </SocialButton>
        <SocialButton
          name="Instagram"
          href="https://instagram.com/hxrshityadav"
        >
          <Instagram />
        </SocialButton>
        <SocialButton name="Substack" href="https://hxrshit.substack.com/">
          <Substack />
        </SocialButton>
        <SocialButton name="Medium" href="https://medium.com/@hxrshityadav">
          <Medium />
        </SocialButton>
        <SocialHoverCard socialName="Resume">
          <SoftPillButton
            as="a"
            href="/resume"
            variant="secondary"
            className={socialButtonClass}
          >
            <div className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
              <span className="size-[14px] shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  className="size-[14px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="M8 13h8M8 17h8" />
                </svg>
              </span>
              Resume
            </div>
          </SoftPillButton>
        </SocialHoverCard>
      </div>
    </section>
  );
}
