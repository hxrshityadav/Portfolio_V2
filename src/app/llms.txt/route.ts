import { getPublishedBlogPosts } from '@/lib/blog';
import { INDEXABLE_PATHS, canonicalUrl } from '@/lib/site';

export const dynamic = 'force-static';

const pages: Record<string, { name: string; summary: string }> = {
  '/': {
    name: 'Home',
    summary: 'Introduction, selected projects, and writing.',
  },
  '/projects': { name: 'Projects', summary: 'ResuMate and Snipr.' },
  '/blog': { name: 'Blog', summary: 'Essays and notes.' },
  '/work-experience': { name: 'Work experience', summary: 'Roles and dates.' },
  '/contact': { name: 'Contact', summary: 'How to get in touch.' },
  '/resume': { name: 'Resume', summary: 'Professional CV.' },
  '/gears': { name: 'Gears', summary: 'Hardware and software setup.' },
  '/setup': { name: 'Setup', summary: 'VS Code setup notes.' },
  '/journey': { name: 'Journey', summary: 'Learning timeline.' },
  '/journey/certificates': {
    name: 'Certificates',
    summary: 'Certificates and achievements.',
  },
};

export function GET() {
  const posts = getPublishedBlogPosts().filter(
    (post) => post.frontmatter.isPublished && !post.frontmatter.externalLink,
  );

  const lines = [
    '# Harshit Yadav',
    '',
    '> Software developer and content creator. This file lists public pages. It does not control search ranking or AI citations.',
    '',
    '## Pages',
    '',
    ...INDEXABLE_PATHS.map((pathname) => {
      const page = pages[pathname];
      return `- [${page?.name ?? pathname}](${canonicalUrl(pathname)}): ${page?.summary ?? pathname}`;
    }),
    '',
    '## Essays',
    '',
    ...posts.map(
      (post) =>
        `- [${post.frontmatter.title}](${canonicalUrl(`/blog/${post.slug}`)}): ${post.frontmatter.description}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
