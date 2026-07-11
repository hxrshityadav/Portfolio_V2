'use client';

import React, { useState } from 'react';
import { useUmami } from '@/hooks/use-umami';
import { cn } from '@/lib/utils';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { useHapticFeedback } from '@/hooks/use-haptic-feedback';

// Import local SVGs
import Github from '@/components/svgs/Github';
import Instagram from '@/components/svgs/Instagram';
import LinkedIn from '@/components/svgs/LinkedIn';
import X from '@/components/svgs/X';
import Youtube from '@/components/svgs/Youtube';

// Inline Telegram SVG icon
const TelegramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedIn,
  GitHub: Github,
  X: X,
  Instagram: Instagram,
  YouTube: Youtube,
  Telegram: TelegramIcon,
};

interface LinkCardProps {
  href: string;
  label: string;
  description?: string;
  icon?: string; // e.g. "📄", "🌐" for emoji primary actions
  iconName?: string; // e.g. "GitHub" to map social SVGs
  external?: boolean;
  variant?: 'primary' | 'social' | 'content' | 'opportunity';
  ctaText?: string;
}

export function LinkCard({
  href,
  label,
  description,
  icon,
  iconName,
  external = true,
  variant = 'content',
  ctaText,
}: LinkCardProps) {
  const { trackEvent } = useUmami();
  const { triggerHaptic, isMobile } = useHapticFeedback();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    // Analytics tracking
    trackEvent({
      name: 'link_clicked',
      data: {
        destination: href,
        label,
        variant,
      },
    });

    if (isMobile()) {
      triggerHaptic('light');
    }

    // Support loading feedback for a better feel on slower internal route changes or mock states
    if (!external && href.startsWith('/')) {
      setIsLoading(true);
      // Safety timeout to reset loading in case page transitions are fast
      setTimeout(() => setIsLoading(false), 800);
    }
  };

  const SocialIcon = iconName ? socialIconMap[iconName] : null;

  // Primary Action Button styling (Height 56px, Grid/Block layout, Arrow)
  if (variant === 'primary') {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={cn(
          'relative flex h-[56px] w-full items-center justify-between px-6 rounded-xl border border-border bg-card/40 backdrop-blur-sm text-foreground transition-all duration-200 select-none cursor-pointer outline-none',
          'hover:bg-zinc-100 hover:border-zinc-300 dark:hover:bg-zinc-900/60 dark:hover:border-zinc-800',
          'focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring/80',
          'active:scale-[0.98]',
          isLoading && 'opacity-70 pointer-events-none'
        )}
        aria-label={`${label}${external ? ', opens in new tab' : ''}`}
        aria-busy={isLoading}
      >
        <span className="flex items-center gap-4 text-base font-semibold">
          {isLoading ? (
            <Loader2 className="size-5 animate-spin text-muted-foreground" />
          ) : icon ? (
            <span className="text-xl shrink-0" role="img" aria-hidden="true">
              {icon}
            </span>
          ) : null}
          <span>{label}</span>
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground shrink-0" />
      </a>
    );
  }

  // Social grid cards
  if (variant === 'social') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={cn(
          'flex items-center justify-between p-4 min-h-[72px] rounded-xl border border-border bg-card/30 backdrop-blur-sm transition-all duration-200 cursor-pointer outline-none',
          'hover:bg-zinc-100 hover:border-zinc-300 dark:hover:bg-zinc-900/60 dark:hover:border-zinc-800',
          'focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring/80',
          'active:scale-[0.98]'
        )}
        aria-label={`${label} profile, opens in new tab`}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900 text-muted-foreground">
            {SocialIcon ? <SocialIcon className="size-5" /> : null}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate text-foreground">{label}</span>
            {description && (
              <span className="text-[12px] text-muted-foreground truncate">{description}</span>
            )}
          </div>
        </div>
        <ArrowUpRight className="size-4 text-muted-foreground shrink-0 ml-2" />
      </a>
    );
  }

  // Content Resource row item
  if (variant === 'content') {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={cn(
          'flex items-center justify-between p-4 min-h-[64px] rounded-xl border border-border bg-card/20 backdrop-blur-sm transition-all duration-200 cursor-pointer outline-none',
          'hover:bg-zinc-100 hover:border-zinc-300 dark:hover:bg-zinc-900/60 dark:hover:border-zinc-800',
          'focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring/80',
          'active:scale-[0.98]'
        )}
        aria-label={`${label}${external ? ', opens in new tab' : ''}`}
      >
        <div className="flex flex-col min-w-0 pr-4">
          <span className="text-sm font-semibold text-foreground break-words">{label}</span>
          {description && (
            <span className="text-[12px] text-muted-foreground mt-0.5 break-words">{description}</span>
          )}
        </div>
        <ArrowUpRight className="size-4 text-muted-foreground shrink-0" />
      </a>
    );
  }

  // Opportunities row item with a primary-styled Action button
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-border bg-card/30 backdrop-blur-sm transition-all duration-200'
      )}
    >
      <div className="flex flex-col">
        <h4 className="text-sm font-bold text-foreground">{label}</h4>
        {description && (
          <p className="text-[13px] text-muted-foreground mt-1 max-w-[400px]">
            {description}
          </p>
        )}
      </div>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={cn(
          'inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring/50 outline-none active:scale-95 shrink-0 text-center'
        )}
        aria-label={`${ctaText || 'Get in touch'} for ${label}${external ? ', opens in new tab' : ''}`}
      >
        {ctaText || 'Get Started'}
      </a>
    </div>
  );
}
