'use client';

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command';
import {
  ArrowDown,
  ArrowUp,
  Code,
  CornerDownLeft,
  FileText,
  Home,
  LayoutDashboard,
  Wrench,
} from 'lucide-react';
import * as React from 'react';

const destinations = [
  {
    name: 'Go to Home',
    description: 'Navigate to the homepage',
    href: '/',
    shortcut: 'H',
    key: 'h',
    icon: Home,
  },
  {
    name: 'Go to Resume',
    description: 'View and download my resume',
    href: '/resume',
    shortcut: 'R',
    key: 'r',
    icon: FileText,
  },
  {
    name: 'Go to Projects',
    description: 'Browse selected work',
    href: '/#projects',
    shortcut: 'P',
    key: 'p',
    icon: Code,
  },
  {
    name: 'Go to Blog',
    description: 'Browse all blog posts',
    href: '/blog',
    shortcut: 'B',
    key: 'b',
    icon: LayoutDashboard,
  },
  {
    name: 'Go to Gears',
    description: 'View my setup and tools',
    href: '/gears',
    shortcut: 'G',
    key: 'g',
    icon: Wrench,
  },
];

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
        return;
      }

      if (!open || !event.shiftKey) return;
      const destination = destinations.find(
        (item) => item.key === event.key.toLowerCase(),
      );
      if (destination) {
        event.preventDefault();
        setOpen(false);
        window.location.assign(destination.href);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    window.location.assign(href);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative cursor-pointer font-mono transition-all duration-300 active:scale-95"
      >
        <div className="pointer-events-none absolute -inset-[4.5px] rounded-[9px] border border-black/5 transition-colors duration-300 dark:border-white/5" />
        <div className="relative flex items-center gap-1.5 rounded-[5px] border border-black/5 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-500 shadow-sm shadow-black/20 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/5 dark:bg-[#09090b] dark:text-zinc-400 dark:shadow-lg dark:shadow-black/80 dark:hover:bg-[#121214] dark:hover:text-zinc-100">
          <span>{'\u2318'}</span>
          <span>K</span>
        </div>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen} showCloseButton={false}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          <div
            className="absolute top-0 right-0 left-0 h-px border-t border-black/50 dark:border-white/[0.18]"
            style={{
              maskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
            }}
          />
          <div
            className="absolute right-0 bottom-0 left-0 h-px border-b border-black/50 dark:border-white/[0.18]"
            style={{
              maskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
            }}
          />
          <div
            className="absolute top-0 bottom-0 left-0 w-px border-l border-black/50 dark:border-white/[0.18]"
            style={{
              maskImage:
                'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage:
                'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
            }}
          />
          <div
            className="absolute top-0 right-0 bottom-0 w-px border-r border-black/50 dark:border-white/[0.18]"
            style={{
              maskImage:
                'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage:
                'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
            }}
          />
          <span className="corner-dot absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
          <span className="corner-dot absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
          <span className="corner-dot absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
          <span className="corner-dot absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
        </div>
        <CommandInput
          placeholder="Type a command or search..."
          className="border-none focus:ring-0"
        />
        <CommandList className="px-3 py-4">
          <CommandEmpty className="font-mono">
            No destination found.
          </CommandEmpty>
          <CommandGroup heading="Navigation">
            {destinations.map((destination) => {
              const Icon = destination.icon;
              return (
                <CommandItem
                  key={destination.name}
                  onSelect={() => navigate(destination.href)}
                  className="group cursor-pointer rounded-[5px] px-3 py-3 font-mono data-[selected=true]:bg-zinc-100 dark:data-[selected=true]:bg-white/[0.06]"
                >
                  <Icon className="mr-1 size-[18px] text-zinc-500" />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-100">
                      {destination.name}
                    </span>
                    <span className="text-[12px] text-zinc-500 dark:text-zinc-400">
                      {destination.description}
                    </span>
                  </div>
                  <CommandShortcut className="rounded-[4px] border border-zinc-200 bg-zinc-100 px-2 py-1 font-mono text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
                    {destination.shortcut}
                  </CommandShortcut>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>{' '}
      </CommandDialog>
    </>
  );
}
