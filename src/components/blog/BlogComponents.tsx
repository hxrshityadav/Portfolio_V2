import Image from 'next/image';
import React from 'react';

import { CodeCopyButton } from './CodeCopyButton';

export const BlogComponents = {
  // Override default image component
  img: ({
    src,
    alt,
    ...props
  }: {
    src: string;
    alt: string;
    [key: string]: unknown;
  }) => (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={400}
      className="rounded-lg"
      {...props}
    />
  ),
  // Custom heading with better styling
  h1: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <h2 className="mb-6 text-4xl font-bold" {...props}>
      {children}
    </h2>
  ),
  h2: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <section className="relative my-8 block w-full py-3">
      <div
        className="absolute top-0 -right-4 -left-4 h-px bg-black/30 dark:bg-white/[0.15]"
        style={{
          maskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
          WebkitMaskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
        }}
      />
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
      <h2 className="!m-0 text-3xl font-semibold" {...props}>
        {children}
      </h2>
      <div
        className="absolute -right-4 bottom-0 -left-4 h-px bg-black/30 dark:bg-white/[0.15]"
        style={{
          maskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
          WebkitMaskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
        }}
      />
      <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
      <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
    </section>
  ),
  h3: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <section className="relative my-6 block w-full py-2">
      <div
        className="absolute top-0 -right-4 -left-4 h-px bg-black/30 dark:bg-white/[0.15]"
        style={{
          maskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
          WebkitMaskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
        }}
      />
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
      <h3 className="!m-0 text-2xl font-medium" {...props}>
        {children}
      </h3>
      <div
        className="absolute -right-4 bottom-0 -left-4 h-px bg-black/30 dark:bg-white/[0.15]"
        style={{
          maskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
          WebkitMaskImage:
            'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
        }}
      />
      <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
      <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
    </section>
  ),
  // Markdown horizontal rules are intentionally removed; heading blocks provide the visual separators.
  hr: () => null,
  // Custom paragraph styling
  p: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <p className="text-muted-foreground mb-4 leading-7" {...props}>
      {children}
    </p>
  ),
  // Custom list styling
  ul: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <ul className="mb-4 ml-6 list-disc space-y-2" {...props}>
      {children}
    </ul>
  ),
  ol: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <ol className="mb-4 ml-6 list-decimal space-y-2" {...props}>
      {children}
    </ol>
  ),
  li: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <li className="text-muted-foreground leading-7" {...props}>
      {children}
    </li>
  ),
  pre: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => {
    const getTextContent = (node: React.ReactNode): string => {
      if (typeof node === 'string') {
        return node;
      }
      if (typeof node === 'number') {
        return String(node);
      }
      if (
        React.isValidElement(node) &&
        node.props &&
        typeof node.props === 'object'
      ) {
        return getTextContent(
          (node.props as { children?: React.ReactNode }).children,
        );
      }
      if (Array.isArray(node)) {
        return node.map(getTextContent).join('');
      }
      return '';
    };

    const codeText = getTextContent(children);

    return (
      <div className="group relative mb-4">
        <pre
          className="bg-muted/30 overflow-x-auto rounded-lg border p-4 text-sm [&>code]:bg-transparent [&>code]:p-0"
          {...props}
        >
          {children}
        </pre>
        <CodeCopyButton code={codeText} />
      </div>
    );
  },
  // Inline code styling (not affected by syntax highlighting)
  code: ({
    children,
    className,
    ...props
  }: {
    children: React.ReactNode;
    className?: string;
    [key: string]: unknown;
  }) => {
    // If it's part of a pre block (syntax highlighted), don't apply inline styling
    if (className?.includes('language-')) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    // Inline code styling
    return (
      <code className="rounded px-2 py-1 font-mono text-sm" {...props}>
        {children}
      </code>
    );
  },
  // Custom blockquote styling
  blockquote: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <blockquote
      className="border-primary text-muted-foreground mb-4 border-l-4 pl-4 italic"
      {...props}
    >
      {children}
    </blockquote>
  ),
};
