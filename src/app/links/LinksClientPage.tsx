'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  linksHeroConfig,
  primaryActions,
  socialLinks,
  contentLinks,
  opportunityLinks,
} from '@/config/links';
import { LinkCard } from '@/components/links/LinkCard';
import { ThemeToggleButton } from '@/components/common/ThemeSwitch';
import { footerConfig } from '@/config/Footer';

export default function LinksClientPage() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <div className="relative min-h-screen bg-background font-sans text-foreground pb-24 pt-12 px-6">
      {/* Floating Theme Toggle (top right corner) */}
      <div className="absolute right-6 top-6 z-10">
        <ThemeToggleButton variant="circle" start="top-right" blur />
      </div>

      <div className="mx-auto max-w-[640px] w-full flex flex-col gap-10">
        {/* Hero Section */}
        <header className="flex flex-col items-center text-center mt-6">
          <div className="relative size-24 mb-4 select-none">
            {avatarError ? (
              <div
                className="flex size-full items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono text-2xl font-bold border-2 border-border shadow-md"
                aria-label="HY initials fallback avatar"
              >
                HY
              </div>
            ) : (
              <Image
                src={linksHeroConfig.avatar}
                alt={linksHeroConfig.name}
                width={96}
                height={96}
                priority
                className="rounded-full object-cover border-2 border-border shadow-md"
                onError={() => setAvatarError(true)}
              />
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {linksHeroConfig.name}
          </h1>

          <p className="text-sm text-muted-foreground mt-2 max-w-[480px] break-words">
            {linksHeroConfig.bio}
          </p>

          {/* Status Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {linksHeroConfig.statusBadges.map((badge, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-900 border border-border/60 px-3 py-1 text-xs font-semibold text-foreground tag-inner-shadow"
              >
                {badge}
              </span>
            ))}
          </div>
        </header>

        {/* Primary Actions Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {primaryActions.length > 0 ? (
            primaryActions.map((action) => (
              <LinkCard
                key={action.label}
                href={action.href}
                label={action.label}
                icon={action.icon}
                external={action.external}
                variant="primary"
              />
            ))
          ) : (
            <p className="text-center text-sm text-muted-foreground col-span-2">
              Actions coming soon.
            </p>
          )}
        </section>

        {/* Social Links Section */}
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Find Me Online
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.length > 0 ? (
              socialLinks.map((social) => (
                <LinkCard
                  key={social.platform}
                  href={social.href}
                  label={social.platform}
                  description={social.description}
                  iconName={social.iconName}
                  variant="social"
                  external={true}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground col-span-2 py-4 text-center border border-dashed rounded-xl">
                Links coming soon.
              </p>
            )}
          </div>
        </section>

        {/* Featured Content Section */}
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Featured Content
          </h2>
          <div className="flex flex-col gap-3">
            {contentLinks.length > 0 ? (
              contentLinks.map((content) => (
                <LinkCard
                  key={content.title}
                  href={content.href}
                  label={content.title}
                  description={content.description}
                  variant="content"
                  external={content.href.startsWith('http')}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground py-6 text-center border border-dashed rounded-xl">
                New resources are being added.
              </p>
            )}
          </div>
        </section>

        {/* Opportunities Section */}
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Work Together
          </h2>
          <div className="flex flex-col gap-4">
            {opportunityLinks.length > 0 ? (
              opportunityLinks.map((opp) => (
                <LinkCard
                  key={opp.title}
                  href={opp.href}
                  label={opp.title}
                  description={opp.description}
                  ctaText={opp.ctaText}
                  variant="opportunity"
                  external={opp.href.startsWith('mailto:')}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground py-6 text-center border border-dashed rounded-xl">
                Opportunities coming soon.
              </p>
            )}
          </div>
        </section>

        {/* Custom Links Page Footer */}
        <footer className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-border/40 pt-8 text-center text-xs text-muted-foreground select-none">
          <p>
            &copy; {new Date().getFullYear()} {footerConfig.developer}. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
