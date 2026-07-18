'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import React, { useState } from 'react';
import { createPortal } from 'react-dom';

const darkBannerImage =
  '/ChatGPT%20Image%20May%2022%2C%202026%2C%2012_49_39%20AM.jpg';

interface SocialProfile {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  banner?: string;
  stats: {
    label: string;
    value: string | number;
  }[];
}

const socialProfiles: Record<string, SocialProfile> = {
  GitHub: {
    name: 'Harshit Yadav',
    handle: '@HxrshitYadav',
    avatar: 'https://avatars.githubusercontent.com/u/85622854?v=4',
    bio: 'Tech geek and lifelong learner. I love to code and keep finding better ways to build.',
    location: 'Noida, Uttar Pradesh, India',
    stats: [
      { value: '11', label: 'Repositories' },
      { value: '5', label: 'Followers' },
    ],
  },
  Twitter: {
    name: 'Harshit Yadav',
    handle: '@HxrshitYadav',
    avatar: 'https://github.com/hxrshityadav.png',
    bio: 'Recent CS Grad | Grinding Java backend & DSA | Navigating the 2026 job market.',
    location: 'Delhi, India',
    stats: [
      { value: '360', label: 'Following' },
      { value: '1,447', label: 'Followers' },
    ],
  },
  LinkedIn: {
    name: 'Harshit Yadav',
    handle: 'in/hxrshityadav',
    avatar: 'https://github.com/hxrshityadav.png',
    bio: 'Full-Stack Developer building an AI SaaS with Spring Boot and React.',
    location: 'Greater Delhi Area',
    stats: [
      { value: '2,482', label: 'Followers' },
      { value: '500+', label: 'Connections' },
    ],
  },
  Instagram: {
    name: 'Harshit Yadav',
    handle: '@hxrshityadav',
    avatar: 'https://avatars.githubusercontent.com/u/85622854?v=4',
    bio: 'Average CSE grad to software engineer. Documenting every lesson, project, and mistake.',
    location: 'India',
    stats: [
      { value: '36', label: 'Posts' },
      { value: '30.2K', label: 'Followers' },
    ],
  },
  Medium: {
    name: 'Harshit Yadav',
    handle: '@hxrshityadav',
    avatar: 'https://github.com/hxrshityadav.png',
    bio: 'Writing about Java, Spring Boot, React, and building products.',
    location: 'Delhi, India',
    stats: [
      { value: '10', label: 'Stories' },
      { value: '150', label: 'Followers' },
    ],
  },
  Substack: {
    name: 'Harshit Yadav',
    handle: '@hxrshityadav',
    avatar: 'https://avatars.githubusercontent.com/u/85622854?v=4',
    bio: 'I write about programming, DSA, web development, productivity, and the lessons I learn while building.',
    location: "Harshit Yadav's Substack",
    stats: [{ value: '1.6K+', label: 'Subscribers' }],
  },
  Resume: {
    name: 'Harshit Yadav',
    handle: 'Resume / CV',
    avatar: 'https://github.com/hxrshityadav.png',
    banner: darkBannerImage,
    bio: 'View my Resume to explore my experience, projects, and technical background.',
    location: 'Delhi, India',
    stats: [
      { value: '3+', label: 'Years Exp' },
      { value: '10+', label: 'Projects' },
    ],
  },
};

interface SocialHoverCardProps {
  socialName: string;
  children: React.ReactNode;
}

export default function SocialHoverCard({
  socialName,
  children,
}: SocialHoverCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const profile = socialProfiles[socialName];

  if (!profile) {
    return <>{children}</>;
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    let x = e.clientX + 15;
    let y = e.clientY + 15;

    if (typeof window !== 'undefined') {
      const cardWidth = socialName === 'Resume' ? 140 : 250;
      const cardHeight = socialName === 'Resume' ? 42 : 280;
      if (x + cardWidth > window.innerWidth) {
        x = e.clientX - cardWidth - 15;
      }
      if (y + cardHeight > window.innerHeight) {
        y = e.clientY - cardHeight - 15;
      }
    }

    setCoords({ x, y });
  };

  return (
    <>
      <span
        onMouseEnter={(e) => {
          setIsHovered(true);
          handleMouseMove(e);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setIsHovered(false)}
        className="inline-block cursor-pointer"
      >
        {children}
      </span>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isHovered && (
              <div className="pointer-events-none fixed inset-0 z-[9999]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 5 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  style={{
                    position: 'fixed',
                    left: coords.x,
                    top: coords.y,
                  }}
                  className={cn(
                    'text-zinc-900 select-none dark:text-zinc-100',
                    socialName === 'Resume'
                      ? 'rounded-lg border border-black/10 bg-white px-4 py-2.5 text-[12px] font-semibold shadow-xl dark:border-white/10 dark:bg-[#0c0c0e]'
                      : 'w-[230px] overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl sm:w-[250px] dark:border-white/10 dark:bg-[#0c0c0e]',
                  )}
                >
                  {socialName === 'Resume' ? (
                    <span>View my Resume</span>
                  ) : socialName === 'GitHub' || socialName === 'Discord' ? (
                    <div className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          <div className="h-12 w-12 overflow-hidden rounded-full border border-black/5 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900">
                            <Image
                              src={profile.avatar}
                              alt={profile.name}
                              width={48}
                              height={48}
                              loading="eager"
                              decoding="async"
                              quality={75}
                              sizes="48px"
                              className="h-full w-full object-cover opacity-90 mix-blend-multiply contrast-100 grayscale dark:mix-blend-normal"
                            />
                          </div>
                          {socialName === 'Discord' && (
                            <div className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 shadow-sm dark:border-[#0c0c0e]" />
                          )}
                        </div>

                        <div className="flex min-w-0 flex-col">
                          <h3 className="truncate text-[13px] leading-tight font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {profile.name}
                          </h3>
                          <span
                            className={cn(
                              'mt-0.5 text-[11px] leading-none',
                              socialName === 'Discord'
                                ? 'font-sans text-zinc-400 dark:text-zinc-500'
                                : 'font-mono text-zinc-400 dark:text-zinc-500',
                            )}
                          >
                            {profile.handle}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <p className="text-[11.5px] leading-relaxed text-zinc-800 dark:text-zinc-300">
                          {profile.bio}
                        </p>
                      </div>

                      {socialName === 'Discord' && (
                        <div className="mt-3.5 flex items-center justify-between border-t border-black/5 pt-3 text-[11px] dark:border-white/5">
                          <div className="flex items-center gap-2">
                            <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" />
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                              Online
                            </span>
                          </div>
                          <span className="font-sans text-[9.5px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                            Active Status
                          </span>
                        </div>
                      )}

                      {profile.location && (
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3 w-3 shrink-0 text-zinc-400 dark:text-zinc-500"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                            {profile.location}
                          </span>
                        </div>
                      )}

                      {profile.stats && profile.stats.length > 0 && (
                        <div className="mt-3.5 flex items-center gap-5 border-t border-black/5 pt-3 text-[11.5px] text-zinc-400 dark:border-white/5 dark:text-zinc-500">
                          {profile.stats.map((stat, i) => (
                            <div key={i} className="flex items-center gap-1">
                              <span className="font-extrabold text-zinc-950 dark:text-zinc-100">
                                {stat.value}
                              </span>
                              <span className="text-zinc-400 dark:text-zinc-500">
                                {stat.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      {profile.banner ? (
                        <div className="relative h-[64px] w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                          {profile.banner.startsWith('bg-') ? (
                            <div
                              className={cn('h-full w-full', profile.banner)}
                            />
                          ) : (
                            <Image
                              src={profile.banner}
                              alt="Banner"
                              width={250}
                              height={64}
                              loading="eager"
                              decoding="async"
                              quality={75}
                              sizes="250px"
                              className="h-full w-full origin-right scale-[1.15] object-cover opacity-95"
                            />
                          )}
                        </div>
                      ) : (
                        <div className="relative h-[36px] w-full border-b border-black/5 bg-gradient-to-r from-zinc-100 to-zinc-200 dark:border-white/5 dark:from-zinc-900 dark:to-zinc-950" />
                      )}

                      <div className="p-3.5 pt-0">
                        <div className="relative mb-1.5 h-9">
                          <div
                            className={cn(
                              'absolute -top-7 left-0 shrink-0 overflow-hidden rounded-full border-2 bg-zinc-100 shadow-sm dark:bg-zinc-900',
                              profile.banner
                                ? 'h-14 w-14 border-white dark:border-[#0c0c0e]'
                                : '-top-4 h-12 w-12 border-black/5 dark:border-white/10',
                            )}
                          >
                            <Image
                              src={profile.avatar}
                              alt={profile.name}
                              width={56}
                              height={56}
                              loading="eager"
                              decoding="async"
                              quality={75}
                              sizes="56px"
                              className="h-full w-full object-cover opacity-90 mix-blend-multiply contrast-100 grayscale dark:mix-blend-normal"
                            />
                          </div>
                        </div>

                        <div className="flex min-w-0 flex-col">
                          <div className="flex items-center gap-1.5">
                            <h3 className="truncate text-[13px] leading-none font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                              {profile.name}
                            </h3>
                            {socialName === 'Twitter' && (
                              <svg
                                viewBox="0 0 24 24"
                                className="h-[13.5px] w-[13.5px] shrink-0 fill-current text-[#1d9bf0] select-none"
                              >
                                <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.408-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.408.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.72 3.28L6.47 12.5c-.39-.39-.39-1.03 0-1.42s1.02-.39 1.41 0l2.2 2.2 5.09-5.09c.39-.39 1.03-.39 1.42 0s.39 1.03 0 1.42l-5.8 5.8c-.2.2-.46.3-.71.3s-.51-.1-.71-.3z" />
                              </svg>
                            )}
                          </div>
                          <span className="mt-0.5 font-mono text-[10px] leading-none text-zinc-400 dark:text-zinc-500">
                            {profile.handle}
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <p className="font-sans text-[11.5px] leading-[15px] text-zinc-600 dark:text-zinc-300">
                            {profile.bio}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center gap-1">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-2.5 w-2.5 shrink-0 text-zinc-400 dark:text-zinc-500"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                            {profile.location}
                          </span>
                        </div>

                        {profile.stats.length > 0 && (
                          <div className="mt-3.5 flex items-center gap-4 border-t border-black/5 pt-2.5 text-[11px] text-zinc-400 dark:border-white/5 dark:text-zinc-500">
                            {profile.stats.map((stat, i) => (
                              <div key={i} className="flex items-center gap-1">
                                <span className="font-extrabold text-zinc-950 dark:text-zinc-100">
                                  {stat.value}
                                </span>
                                <span className="text-zinc-400 dark:text-zinc-500">
                                  {stat.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
