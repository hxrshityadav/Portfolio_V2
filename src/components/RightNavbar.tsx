'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function RightNavbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 },
    );

    const sections = [
      'experience',
      'projects',
      'opensource',
      'skills',
      'blogs',
      'highlights',
    ];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const links = [
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Open Source', href: '#opensource' },
    { name: 'Skills', href: '#skills' },
    { name: 'Blog', href: '#blogs' },
    { name: 'Highlights', href: '#highlights' },
  ];

  // Only render on the homepage where the #hash sections exist
  if (pathname !== '/') return null;

  return (
    <div
      className="pointer-events-none fixed inset-y-0 right-0 left-0 z-50 hidden lg:block"
      style={{
        width: 'calc(100vw - var(--removed-body-scroll-bar-size, 0px))',
      }}
    >
      <div className="relative mx-auto h-full w-full max-w-3xl">
        <nav className="pointer-events-auto absolute top-[192px] left-[calc(100%+32px)] mt-2 flex flex-col gap-4">
          <h3 className="mb-1 text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase dark:text-zinc-600">
            Index
          </h3>
          {links.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 text-[12px] font-medium tracking-[0.05em] transition-all duration-300 ease-out ${
                  isActive
                    ? 'text-zinc-800 dark:text-zinc-200'
                    : 'text-zinc-400 hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400'
                }`}
              >
                <span
                  className={`h-[1px] transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-3 bg-zinc-300 dark:bg-zinc-700'
                      : 'w-0 bg-transparent'
                  }`}
                />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
