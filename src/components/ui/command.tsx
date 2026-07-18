'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Command as CommandPrimitive } from 'cmdk';
import { SearchIcon } from 'lucide-react';
import * as React from 'react';

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        'bg-popover text-popover-foreground relative flex h-full w-full flex-col overflow-visible rounded-none',
        className,
      )}
      {...props}
    />
  );
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn(
          'min-h-[440px] overflow-visible border-0 bg-white p-0 shadow-2xl shadow-black/60 sm:max-w-[440px] sm:rounded-none dark:bg-black',
          className,
        )}
        showCloseButton={showCloseButton}
      >
        <Command className="bg-transparent font-mono [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-neutral-500 [&_[cmdk-group-heading]]:uppercase">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  const dash =
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)';
  const verticalDash =
    'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)';
  return (
    <div
      data-slot="command-input-wrapper"
      className="relative mx-4 mt-4 mb-2.5 flex items-center gap-2 bg-zinc-50/50 px-3 dark:bg-white/[0.03]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 right-0 left-0 h-px border-t border-black/50 dark:border-white/[0.18]"
          style={{ maskImage: dash, WebkitMaskImage: dash }}
        />
        <div
          className="absolute right-0 bottom-0 left-0 h-px border-b border-black/50 dark:border-white/[0.18]"
          style={{ maskImage: dash, WebkitMaskImage: dash }}
        />
        <div
          className="absolute top-0 bottom-0 left-0 w-px border-l border-black/50 dark:border-white/[0.18]"
          style={{ maskImage: verticalDash, WebkitMaskImage: verticalDash }}
        />
        <div
          className="absolute top-0 right-0 bottom-0 w-px border-r border-black/50 dark:border-white/[0.18]"
          style={{ maskImage: verticalDash, WebkitMaskImage: verticalDash }}
        />
        <span className="corner-dot absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
        <span className="corner-dot absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
        <span className="corner-dot absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
        <span className="corner-dot absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 !bg-black/55 dark:!bg-white/35" />
      </div>
      <SearchIcon className="relative z-10 size-4 shrink-0 text-neutral-500" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'text-foreground relative z-10 flex h-10 w-full bg-transparent py-2.5 font-mono text-sm outline-hidden placeholder:text-neutral-500 disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      data-lenis-prevent="true"
      className={cn('max-h-none scroll-py-1 overflow-visible', className)}
      {...props}
    />
  );
}
function CommandEmpty(
  props: React.ComponentProps<typeof CommandPrimitive.Empty>,
) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-sm"
      {...props}
    />
  );
}
function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn('text-foreground overflow-hidden p-2', className)}
      {...props}
    />
  );
}
function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn(
        '-mx-1 h-px border-t border-black/20 dark:border-white/[0.12]',
        className,
      )}
      {...props}
    />
  );
}
function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        'relative flex cursor-pointer items-center gap-2 rounded-[5px] px-2.5 py-2 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-zinc-100 data-[selected=true]:text-zinc-950 dark:data-[selected=true]:bg-white/[0.06] dark:data-[selected=true]:text-zinc-100 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className,
      )}
      {...props}
    />
  );
}
function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
