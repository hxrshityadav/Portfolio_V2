import { BlogContent } from '@/components/blog/BlogContent';
import { BlogList } from '@/components/blog/BlogList';
import Container from '@/components/common/Container';
import FontSizeControls from '@/components/common/FontSizeControls';
import { JsonLd } from '@/components/seo/JsonLd';
import ArrowLeft from '@/components/svgs/ArrowLeft';
import { buildRouteMetadata } from '@/config/Meta';
import {
  getBlogPostBySlug,
  getBlogPostSlugs,
  getRelatedPosts,
} from '@/lib/blog';
import { blogPosting, breadcrumb } from '@/lib/jsonld';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const dashedLineMask = {
  maskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  WebkitMaskImage:
    'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
};

function DashedDivider() {
  return (
    <div className="relative h-px">
      <div
        className="absolute top-0 right-[-100vw] left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
        style={dashedLineMask}
      />
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

export async function generateStaticParams() {
  return getBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.frontmatter.isPublished)
    return { title: 'Post Not Found' };

  const { title, description, image, date } = post.frontmatter;
  return buildRouteMetadata({
    pathname: `/blog/${slug}`,
    title,
    description,
    image,
    type: 'article',
    publishedTime: date,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.frontmatter.isPublished) notFound();
  const relatedPosts = await getRelatedPosts(slug, 3);

  return (
    <>
      <JsonLd
        data={blogPosting({
          title: post.frontmatter.title,
          description: post.frontmatter.description,
          slug,
          datePublished: post.frontmatter.date,
          image: post.frontmatter.image,
        })}
      />
      <JsonLd
        data={breadcrumb([
          { name: 'Blog', path: '/blog' },
          { name: post.frontmatter.title, path: `/blog/${slug}` },
        ])}
      />
      <Container className="pt-[51px] pb-0">
        <div className="space-y-10">
          <div className="relative flex items-center py-4">
            <div
              className="absolute top-0 right-[-100vw] left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
              style={dashedLineMask}
            />
            <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
            <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />

            <Link
              href="/blog"
              className="group relative block w-fit cursor-pointer transition-all duration-300 active:scale-95"
            >
              <div className="pointer-events-none absolute -inset-1 rounded-[9px] border border-black/10 transition-colors duration-300 group-hover:border-black/20 dark:border-white/10 dark:group-hover:border-white/20" />
              <div className="relative flex items-center gap-2 rounded-[5px] border border-black/5 bg-zinc-50 px-4 py-2 text-[13px] font-semibold text-zinc-700 shadow-sm shadow-black/20 transition-all duration-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-[#09090b] dark:text-zinc-200 dark:shadow-lg dark:shadow-black/80 dark:hover:bg-[#121214]">
                <ArrowLeft className="size-4 text-zinc-500 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                <span>Back to Blog</span>
              </div>
            </Link>
            <div
              className="absolute right-[-100vw] bottom-0 left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
              style={dashedLineMask}
            />
            <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
            <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
          </div>
          <BlogContent frontmatter={post.frontmatter} content={post.content} />

          {relatedPosts.length > 0 && (
            <section className="space-y-6">
              <DashedDivider />
              <div className="relative pb-3">
                <h2 className="text-2xl font-semibold">Related Posts</h2>
                <div
                  className="absolute right-[-100vw] bottom-0 left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
                  style={dashedLineMask}
                />
                <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
                <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
              </div>
              <BlogList posts={relatedPosts} previewOnHover />
            </section>
          )}

          <div className="relative flex items-center justify-center py-4">
            <div
              className="absolute top-0 right-[-100vw] left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
              style={dashedLineMask}
            />
            <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
            <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />

            <Link
              href="/blog"
              className="group relative block w-fit cursor-pointer transition-all duration-300 active:scale-95"
            >
              <div className="pointer-events-none absolute -inset-1 rounded-[9px] border border-black/10 transition-colors duration-300 group-hover:border-black/20 dark:border-white/10 dark:group-hover:border-white/20" />
              <div className="relative flex items-center gap-1.5 rounded-[5px] border border-black/5 bg-zinc-50 px-4 py-2 text-[12px] font-medium text-zinc-500 shadow-sm shadow-black/20 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-white/10 dark:bg-[#09090b] dark:text-zinc-400 dark:shadow-lg dark:shadow-black/80 dark:hover:bg-[#121214] dark:hover:text-zinc-100">
                <span className="flex items-center gap-1.5">
                  View All Blogs
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3.5 text-zinc-500 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </div>
            </Link>
            <div
              className="absolute right-[-100vw] bottom-0 left-[-100vw] h-px bg-black/30 dark:bg-white/[0.15]"
              style={dashedLineMask}
            />
            <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
            <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
          </div>
        </div>
      </Container>
      <FontSizeControls />
    </>
  );
}
