'use client';

import { BlogList } from '@/components/blog/BlogList';
import Container from '@/components/common/Container';
import { BlogPostPreview } from '@/types/blog';

interface BlogPageClientProps {
  initialPosts: BlogPostPreview[];
}

const dashedLineMask = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

export function BlogPageClient({ initialPosts }: BlogPageClientProps) {
  return (
    <Container className="pt-16 pb-4">
      <div className="space-y-4">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Blogs
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Thoughts, tutorials, and insights on engineering, and programming.
          </p>
        </div>

        <div className="relative h-px">
          <div
            className="absolute top-0 right-[-100vw] left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
            style={dashedLineMask}
          />
          <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
          <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
        </div>

        <section className="space-y-0">
          <div className="relative flex items-center justify-between py-2">
            <h2 className="text-2xl font-semibold">
              Latest Posts
              {initialPosts.length > 0 && (
                <span className="text-muted-foreground ml-2 text-sm font-normal">
                  ({initialPosts.length}{' '}
                  {initialPosts.length === 1 ? 'post' : 'posts'})
                </span>
              )}
            </h2>
            <div
              className="absolute right-[-100vw] bottom-0 left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
              style={dashedLineMask}
            />
            <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
            <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
          </div>
          <BlogList posts={initialPosts} previewOnHover />
        </section>
      </div>
    </Container>
  );
}
