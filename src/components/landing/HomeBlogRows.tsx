'use client';

import type { BlogPostPreview } from '@/types/blog';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { useRef, useState } from 'react';

import Calender from '../svgs/Calender';

const dashedLineMask = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

export default function HomeBlogRows({ posts }: { posts: BlogPostPreview[] }) {
  return (
    <>
      {posts.slice(0, 3).map((post, index) => (
        <HomeBlogRow
          key={post.slug}
          post={post}
          isLast={index === Math.min(posts.length, 3) - 1}
        />
      ))}
    </>
  );
}

function HomeBlogRow({
  post,
  isLast,
}: {
  post: BlogPostPreview;
  isLast: boolean;
}) {
  const { frontmatter, slug } = post;
  const href = frontmatter.externalLink ?? `/blog/${slug}`;
  const external = Boolean(frontmatter.externalLink);
  const rowRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState({ visible: false, x: 0, y: 0 });
  const date = new Date(frontmatter.date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
  const movePreview = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPreview({
      visible: true,
      x: Math.max(12, event.clientX - rect.left + 18),
      y: Math.max(8, event.clientY - rect.top + 18),
    });
  };
  const props = external
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { href };

  return (
    <div
      ref={rowRef}
      className="group relative flex items-center justify-between px-1 py-3 first:pt-1 last:pb-3"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Link
          {...props}
          className="pr-4 text-[15px] leading-snug font-bold text-zinc-900 transition-colors group-hover:text-zinc-600 sm:text-[16px] dark:text-zinc-100 dark:group-hover:text-zinc-300"
          onPointerEnter={movePreview}
          onPointerMove={movePreview}
          onPointerLeave={() =>
            setPreview((current) => ({ ...current, visible: false }))
          }
        >
          {frontmatter.title}
        </Link>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] text-zinc-500 select-none">
          <span className="flex items-center gap-1">
            <Calender className="size-3.5" />
            {date}
          </span>
          <span className="text-zinc-300 dark:text-zinc-800">|</span>
          <div className="flex flex-wrap gap-1.5">
            {frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[4px] border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] transition-colors hover:bg-zinc-100 dark:border-zinc-800/80 dark:bg-[#0c0c0e] dark:hover:bg-[#121214]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Link
        {...props}
        className="flex shrink-0 items-center justify-center pl-2 text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:text-zinc-600 dark:group-hover:text-zinc-200"
      >
        {external ? (
          <ArrowUpRight className="size-4" />
        ) : (
          <ArrowRight className="size-4" />
        )}
      </Link>
      {!isLast && (
        <div
          className="pointer-events-none absolute right-[-16px] bottom-0 left-[-16px] h-px border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
      )}
      <aside
        aria-hidden="true"
        className={`pointer-events-none absolute z-50 hidden w-72 overflow-hidden rounded-[7px] border border-zinc-200/80 bg-white shadow-xl shadow-zinc-950/15 transition-opacity duration-150 md:block dark:border-white/10 dark:bg-[#09090b] dark:shadow-black/50 ${preview.visible ? 'opacity-100' : 'opacity-0'}`}
        style={{ left: preview.x, top: preview.y }}
      >
        <div className="relative aspect-[16/7] border-b border-zinc-200/80 dark:border-white/10">
          <Image
            src={frontmatter.image}
            alt={frontmatter.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
            Blog preview
          </p>
          <p className="line-clamp-2 text-sm leading-5 font-semibold text-zinc-900 dark:text-zinc-100">
            {frontmatter.title}
          </p>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500">
            {frontmatter.description}
          </p>
        </div>
      </aside>
    </div>
  );
}
