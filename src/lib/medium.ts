import { BlogPostPreview } from '@/types/blog';

const MEDIUM_RSS_URL = 'https://medium.com/feed/@hxrshityadav';

const decodeHtml = (value: string) =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

const getTag = (item: string, tag: string) => {
  const match = item.match(
    new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'),
  );
  return match ? decodeHtml(match[1]) : '';
};

export async function getMediumBlogPosts(): Promise<BlogPostPreview[]> {
  try {
    const response = await fetch(MEDIUM_RSS_URL, {
      next: { revalidate: 3600 },
      headers: { 'User-Agent': 'Harshit-Yadav-Portfolio/1.0' },
    });
    if (!response.ok) return [];

    const feed = await response.text();
    const items = feed.match(/<item>[\s\S]*?<\/item>/gi) ?? [];

    return items.reduce<BlogPostPreview[]>((posts, item) => {
      const link = getTag(item, 'link');
      const title = getTag(item, 'title');
      const description = getTag(item, 'description')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const categories = [
        ...item.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi),
      ]
        .map((match) => decodeHtml(match[1]))
        .filter(Boolean);
      const imageCandidates = [
        ...item.matchAll(/<media:content[^>]+url=["'']([^"'']+)["'']/gi),
        ...item.matchAll(/<img[^>]+src=["'']([^"'']+)["'']/gi),
      ]
        .map((match) => decodeHtml(match[1]))
        .filter(
          (url) =>
            !url.includes('/_/stat') &&
            !url.includes('event=post.clientViewed'),
        );
      const image = imageCandidates[0] ?? '/placeholder.png';
      if (!link || !title) return posts;

      posts.push({
        slug:
          link.split('/').filter(Boolean).pop() ??
          title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        frontmatter: {
          title,
          description: description || 'Read this article on Medium.',
          image,
          tags: categories.length ? categories : ['medium'],
          date: getTag(item, 'pubDate') || new Date().toISOString(),
          isPublished: true,
          externalLink: link,
        },
      });

      return posts;
    }, []);
  } catch {
    return [];
  }
}
