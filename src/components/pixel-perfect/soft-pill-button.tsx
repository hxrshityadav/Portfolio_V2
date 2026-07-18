'use client';

import { useClickSound } from '@/hooks/soundcn/use-click-sound';
import { cn } from '@/lib/utils';
import React from 'react';

export type SoftPillVariant = 'secondary' | 'primary';

interface SoftPillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SoftPillVariant;
  as?: React.ElementType;
  href?: string;
  target?: string;
  rel?: string;
}

const SoftPillButton = React.forwardRef<HTMLButtonElement, SoftPillButtonProps>(
  (
    {
      className,
      children,
      variant = 'secondary',
      as: Comp = 'button',
      onClick,
      ...props
    },
    ref,
  ) => {
    const [playClick] = useClickSound();
    const isPrimary = variant === 'primary';

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playClick();
      onClick?.(e);
    };

    return (
      <Comp
        ref={ref}
        onClick={handleClick}
        className={cn(
          'group relative block rounded-[4px] px-5 py-2.5 text-center text-[13px] font-medium tracking-tight transition-[transform] duration-200 active:scale-[0.99] active:duration-[50ms]',
          '[backdrop-filter:blur(6px)]',
          isPrimary
            ? 'text-neutral-50 dark:text-neutral-950'
            : 'text-neutral-900 dark:text-neutral-300',
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 overflow-hidden rounded-[4px] transition-colors duration-200 group-active:duration-[50ms]',
            isPrimary
              ? 'border border-black/10 bg-[#18181b] group-hover:bg-[#27272a] dark:border-white/10 dark:bg-white dark:group-hover:bg-neutral-100'
              : 'border border-black/5 bg-white/90 group-hover:border-black/10 dark:border-white/5 dark:bg-[#0c0c0e] dark:group-hover:border-white/10 group-hover:dark:bg-[#121214]',
          )}
        >
          {!isPrimary && (
            <span className="absolute inset-0 rounded-[4px] bg-black/[0.02] transition duration-200 group-hover:bg-transparent group-active:bg-black/[0.04] group-active:duration-[50ms] dark:bg-transparent dark:group-hover:bg-white/[0.02] dark:group-active:bg-white/[0.04]" />
          )}
          <span
            className={cn(
              'absolute inset-0 transition duration-200 group-active:opacity-0 group-active:duration-[50ms]',
              isPrimary
                ? 'opacity-[0.12]'
                : 'opacity-[0.16] dark:opacity-[0.04]',
            )}
            style={{
              background:
                'linear-gradient(rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%)',
            }}
          />
          <span
            className={cn(
              'absolute inset-0 transition duration-200 group-active:duration-[50ms]',
              isPrimary
                ? 'opacity-[0.32]'
                : 'opacity-[0.04] dark:opacity-[0.1]',
            )}
            style={{
              background:
                'radial-gradient(65.62% 65.62% at 50% 100%, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%)',
            }}
          />
          {!isPrimary && (
            <span
              className="absolute inset-0 opacity-[0.4] transition duration-200 group-active:opacity-0 group-active:duration-[50ms] dark:opacity-[0.04]"
              style={{
                background:
                  'linear-gradient(99deg, rgba(255, 255, 255, 0) 27.7%, rgba(255, 255, 255, 0.12) 60.19%, rgba(255, 255, 255, 0) 86.06%)',
              }}
            />
          )}
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-0 rounded-[4px] p-px',
              isPrimary ? 'opacity-[0.24]' : 'hidden',
            )}
            style={{
              background: isPrimary
                ? 'linear-gradient(rgb(255, 255, 255) 0%, rgb(153, 153, 153) 55%, rgb(255, 255, 255) 80%, rgb(153, 153, 153) 95%)'
                : 'linear-gradient(transparent 0%, rgb(255, 255, 255) 55%, transparent 80%, rgb(255, 255, 255) 95%)',
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </span>
        <span className="relative">{children}</span>
      </Comp>
    );
  },
);

SoftPillButton.displayName = 'SoftPillButton';

export default SoftPillButton;
