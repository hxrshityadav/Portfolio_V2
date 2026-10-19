import { Badge } from '@/components/ui/badge';
import { BlogFrontmatter } from '@/types/blog';
import rehypeHighlight from '@shikijs/rehype';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';

import Calender from '../svgs/Calender';
import { BlogComponents } from './BlogComponents';

interface BlogContentProps {
  frontmatter: BlogFrontmatter;
  content: string;
}

export function BlogContent({ frontmatter, content }: BlogContentProps) {
  const { title, description, image, tags, date } = frontmatter;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <article className="mx-auto max-w-4xl">
      {/* Hero Section */}
      <header className="mb-8 space-y-6">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-[4px] border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:bg-[#0c0c0e] dark:text-zinc-400"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl leading-tight font-bold lg:text-5xl">
            {title}
          </h1>

          <p className="text-muted-foreground text-xl">{description}</p>

          <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span>Harshit Yadav</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-2">
              <Calender className="size-6" />
              <time dateTime={date}>{formattedDate}</time>
            </span>
          </div>
        </div>

        <div className="relative h-px">
          <div
            className="absolute top-0 right-[-100vw] left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
            style={dashedLineMask}
          />
          <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
          <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
        </div>
      </header>

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote
          source={content}
          components={BlogComponents}
          options={{
            mdxOptions: {
              rehypePlugins: [
                [
                  rehypeHighlight,
                  {
                    theme: 'github-dark',
                  },
                ],
              ],
            },
          }}
        />
      </div>
    </article>
  );
}
