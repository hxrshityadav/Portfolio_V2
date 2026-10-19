export const PRODUCTION_ORIGIN = 'https://harshityadav.dev';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);

export const INDEXABLE_PATHS = [
  '/',
  '/projects',
  '/blog',
  '/work-experience',
  '/contact',
  '/resume',
  '/gears',
  '/setup',
  '/journey',
  '/journey/certificates',
] as const;

export const NOINDEX_PATHS = ['/links'] as const;

/** Profiles that are linked from the public homepage hero. */
export const publicProfiles = [
  'https://x.com/HxrshitYadav',
  'https://www.linkedin.com/in/hxrshityadav/',
  'https://github.com/HxrshitYadav',
  'https://instagram.com/HxrshitYadav',
  'https://medium.com/@hxrshityadav',
  'https://youtube.com/@hxrshityadav',
  'https://hxrshit.substack.com/',
] as const;

export const PERSON_ID = `${PRODUCTION_ORIGIN}/#person`;
export const WEBSITE_ID = `${PRODUCTION_ORIGIN}/#website`;

type SiteEnv = {
  NODE_ENV?: string;
  NEXT_PUBLIC_URL?: string;
};

export function normalizeOrigin(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (url.username || url.password || url.search || url.hash) return null;
    if (url.pathname !== '/' && url.pathname !== '') return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function isLocalOrigin(origin: string): boolean {
  try {
    return LOCAL_HOSTS.has(new URL(origin).hostname);
  } catch {
    return true;
  }
}

/**
 * Production builds ignore localhost configuration so a dev env value
 * cannot become the public canonical host.
 */
export function resolveSiteOrigin(env: SiteEnv = process.env): string {
  const configured = env.NEXT_PUBLIC_URL
    ? normalizeOrigin(env.NEXT_PUBLIC_URL)
    : null;
  const productionBuild = env.NODE_ENV === 'production';

  if (productionBuild) {
    if (
      configured &&
      configured.startsWith('https://') &&
      !isLocalOrigin(configured)
    ) {
      return configured;
    }
    return PRODUCTION_ORIGIN;
  }

  return configured ?? 'http://localhost:3000';
}

export function canonicalUrl(
  pathname: string,
  origin: string = resolveSiteOrigin(),
): string {
  const withoutQuery = pathname.split('?')[0]?.split('#')[0] ?? '/';
  const withSlash = withoutQuery.startsWith('/')
    ? withoutQuery
    : `/${withoutQuery}`;
  const trimmed = withSlash.replace(/\/+$/, '') || '/';
  if (trimmed === '/') return origin;
  return `${origin}${trimmed}`;
}

type GraphNode = Record<string, unknown>;

export function personAndWebsite(description: string): GraphNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Harshit Yadav',
        url: canonicalUrl('/', PRODUCTION_ORIGIN),
        image: `${PRODUCTION_ORIGIN}/assets/avatar.png`,
        jobTitle: 'Software Developer',
        description,
        email: 'mailto:hello@harshityadav.dev',
        sameAs: [...publicProfiles],
        knowsAbout: ['Java', 'Spring Boot', 'React', 'Next.js', 'Firebase'],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: canonicalUrl('/', PRODUCTION_ORIGIN),
        name: 'Harshit Yadav',
        description,
        publisher: { '@id': PERSON_ID },
      },
    ],
  };
}

export function blogPosting(input: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  image?: string;
}): GraphNode {
  const url = canonicalUrl(`/blog/${input.slug}`, PRODUCTION_ORIGIN);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    mainEntityOfPage: url,
    url,
    ...(input.image
      ? { image: new URL(input.image, `${PRODUCTION_ORIGIN}/`).toString() }
      : {}),
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  };
}

export function breadcrumb(items: { name: string; path: string }[]): GraphNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path, PRODUCTION_ORIGIN),
    })),
  };
}

export function projectList(
  projects: { title: string; description: string; url: string }[],
): GraphNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects',
    url: canonicalUrl('/projects', PRODUCTION_ORIGIN),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        description: project.description,
        url: project.url,
      })),
    },
  };
}

export function experienceList(
  roles: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    location: string;
  }[],
): GraphNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Work Experience',
    url: canonicalUrl('/work-experience', PRODUCTION_ORIGIN),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: roles.map((role, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${role.position}, ${role.company}`,
        description: `${role.startDate} - ${role.endDate}. ${role.location}`,
      })),
    },
  };
}

const TEMPLATE_MARKERS = ['ramxcodes', 'ramx.in', 'pasandidaurat.com'];

/**
 * Case-study MDX shipped with the template points at another author's
 * GitHub and domains. Those routes stay available, but they are not
 * this site's public portfolio.
 */
export function isOwnedCaseStudy(frontmatter: {
  title?: string;
  github?: string;
  live?: string;
}): boolean {
  const haystack =
    `${frontmatter.title ?? ''} ${frontmatter.github ?? ''} ${frontmatter.live ?? ''}`.toLowerCase();
  return !TEMPLATE_MARKERS.some((marker) => haystack.includes(marker));
}
