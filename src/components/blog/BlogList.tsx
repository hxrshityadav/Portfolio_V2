import { BlogPostPreview } from '@/types/blog';
import { Fragment } from 'react';

import { BlogCard } from './BlogCard';

interface BlogListProps {
  posts: BlogPostPreview[];
  className?: string;
  previewOnHover?: boolean;
}

const horizontalDashMask = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

const verticalDashMask = {
  maskImage:
    'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)',
};

export function BlogList({
  posts,
  className = '',
  previewOnHover = false,
}: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4 text-center">
        <h2 className="text-2xl font-semibold">No blog posts found</h2>
        <p className="text-muted-foreground">
          Check back later for new content!
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 gap-0 md:grid-cols-2 ${className}`}>
      {posts.map((post, index) => (
        <Fragment key={post.slug}>
          {index > 0 && index % 2 === 0 && (
            <div className="relative col-span-full h-px">
              <div
                className="absolute inset-x-[-100vw] top-0 h-px bg-black/30 dark:bg-white/[0.15]"
                style={horizontalDashMask}
              />
              <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
              <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
            </div>
          )}
          <div className="relative min-w-0 px-5 py-5 first:pl-0 md:odd:pl-0 md:even:pr-0">
            {index % 2 === 1 && (
              <>
                <div
                  className="absolute inset-y-0 left-0 hidden w-px bg-black/30 md:block dark:bg-white/[0.15]"
                  style={verticalDashMask}
                />
                <div className="corner-dot top-0 left-0 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                <div className="corner-dot bottom-0 left-0 hidden -translate-x-1/2 translate-y-1/2 md:block" />
              </>
            )}
            <BlogCard post={post} previewOnHover={previewOnHover} />
          </div>
        </Fragment>
      ))}
    </div>
  );
}
