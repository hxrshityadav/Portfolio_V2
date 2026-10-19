'use client';

import { Badge } from '@/components/ui/badge';
import { BlogPostPreview } from '@/types/blog';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { useRef, useState } from 'react';

import ArrowRight from '../svgs/ArrowRight';
import Calender from '../svgs/Calender';

interface BlogCardProps {
  post: BlogPostPreview;
  previewOnHover?: boolean;
}

export function BlogCard({ post, previewOnHover = false }: BlogCardProps) {
  const { slug, frontmatter } = post;
  const { title, description, image, tags, date } = frontmatter;
  const href = frontmatter.externalLink ?? `/blog/${slug}`;
  const isExternal = Boolean(frontmatter.externalLink);
  const cardRef = useRef<HTMLElement>(null);
  const [previewPoint, setPreviewPoint] = useState({ x: 0, y: 0 });
  const [showPreview, setShowPreview] = useState(false);
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const linkProps = isExternal
    ? { href, target: '_blank', rel: 'noreferrer' }
    : { href };

  const movePreview = (event: React.PointerEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPreviewPoint({
      x: Math.max(16, event.clientX - rect.left + 18),
      y: Math.max(12, event.clientY - rect.top + 18),
    });
  };

  const titleContent = (
    <h3
      className="text-[18px] leading-snug font-bold text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-100 dark:group-hover:text-zinc-300"
      onPointerEnter={(event) => {
        if (!previewOnHover) return;
        movePreview(event);
        setShowPreview(true);
      }}
      onPointerMove={(event) => previewOnHover && movePreview(event)}
      onPointerLeave={() => setShowPreview(false)}
    >
      {title}
    </h3>
  );

  return (
    <article
      ref={cardRef}
      className="group relative flex h-full min-w-0 flex-col justify-between gap-5 py-3"
    >
      <div className="space-y-3">
        {isExternal ? (
          <a {...linkProps}>{titleContent}</a>
        ) : (
          <Link href={href}>{titleContent}</Link>
        )}
        <p className="line-clamp-3 text-sm leading-6 text-zinc-500 dark:text-zinc-500">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="rounded-[4px] border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-800/80 dark:bg-[#0c0c0e] dark:text-zinc-500"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-zinc-500">
        <time className="flex items-center gap-1.5" dateTime={date}>
          <Calender className="size-3.5" /> {formattedDate}
        </time>
        {isExternal ? (
          <a
            {...linkProps}
            className="flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Read on Medium <ArrowRight className="size-3.5" />
          </a>
        ) : (
          <Link
            href={href}
            className="flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Read more <ArrowRight className="size-3.5" />
          </Link>
        )}
      </div>

      {previewOnHover && (
        <aside
          aria-hidden="true"
          className={`pointer-events-none absolute z-50 hidden w-72 overflow-hidden rounded-[7px] border border-zinc-200/80 bg-white shadow-xl shadow-zinc-950/15 transition-opacity duration-150 md:block dark:border-white/10 dark:bg-[#09090b] dark:shadow-black/50 ${showPreview ? 'opacity-100' : 'opacity-0'}`}
          style={{ left: previewPoint.x, top: previewPoint.y }}
        >
          <div className="relative aspect-[16/7] border-b border-zinc-200/80 dark:border-white/10">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
          <div className="p-4">
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
              Related post
            </p>
            <p className="line-clamp-2 text-sm leading-5 font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
            </p>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500">
              {description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-[3px] border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      )}
    </article>
  );
}
