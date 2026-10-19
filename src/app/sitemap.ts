import { getPublishedBlogPosts } from '@/lib/blog';
import { getPublishedProjectCaseStudies } from '@/lib/project';
import { INDEXABLE_PATHS, canonicalUrl, isOwnedCaseStudy } from '@/lib/site';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = INDEXABLE_PATHS.map((pathname) => ({
    url: canonicalUrl(pathname),
  }));

  const posts = getPublishedBlogPosts()
    .filter(
      (post) => post.frontmatter.isPublished && !post.frontmatter.externalLink,
    )
    .map((post) => ({
      url: canonicalUrl(`/blog/${post.slug}`),
    }));

  const caseStudies = getPublishedProjectCaseStudies()
    .filter(
      (study) =>
        study.frontmatter.isPublished && isOwnedCaseStudy(study.frontmatter),
    )
    .map((study) => ({
      url: canonicalUrl(`/projects/${study.slug}`),
    }));

  return [...staticEntries, ...posts, ...caseStudies];
}
