import { canonicalUrl, resolveSiteOrigin } from '@/lib/site';
import { Metadata } from 'next';

import { about } from './About';
import { heroConfig } from './Hero';

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

const siteUrl = resolveSiteOrigin();

// Base site configuration
export const siteConfig = {
  name: heroConfig.name,
  title: 'Harshit Yadav - Portfolio',
  description: 'Software Developer • Content Creator • Entrepreneur',
  url: siteUrl,
  ogImage: '/meta/opengraph-image.png',
  author: {
    name: about.name,
    twitter: '@HxrshitYadav',
    github: 'HxrshitYadav',
    linkedin: 'hxshityadav',
    email: 'hello@harshityadav.dev',
  },
  keywords: [
    'portfolio',
    'developer',
    'software developer',
    'java',
    'spring boot',
    'content creator',
    'web development',
    heroConfig.name.toLowerCase(),
  ],
};

export const pageMetadata: Record<string, PageMeta> = {
  // Home page
  '/': {
    title: `${heroConfig.name} - ${heroConfig.title}`,
    description:
      'Software developer and content creator working with Java, Spring Boot, React, and Next.js. Projects, writing, and work history.',
    keywords: [
      'portfolio',
      'developer',
      'software developer',
      'web development',
      'projects',
    ],
    ogImage: '/meta/hero.png',
    twitterCard: 'summary_large_image',
  },

  // Contact page
  '/contact': {
    title: 'Contact - Get in Touch',
    description:
      "Get in touch with me for collaborations, projects, or opportunities. I'd love to hear from you!",
    keywords: ['contact', 'hire', 'collaboration', 'freelance', 'developer'],
    ogImage: '/meta/contact.png',
    twitterCard: 'summary_large_image',
  },

  // Work Experience page
  '/work-experience': {
    title: 'Work Experience - Professional Journey',
    description:
      'Explore my professional work experience across different companies and roles in software development.',
    keywords: [
      'work experience',
      'career',
      'professional',
      'software developer',
      'employment history',
    ],
    ogImage: '/meta/work.png',
    twitterCard: 'summary_large_image',
  },

  // Projects page
  '/projects': {
    title: 'Projects - My Work & Projects Portfolio',
    description:
      'Discover my projects and work across different technologies and domains. From web apps to mobile solutions.',
    keywords: [
      'projects',
      'portfolio',
      'web development',
      'applications',
      'software',
    ],
    ogImage: '/meta/projects.png',
    twitterCard: 'summary_large_image',
  },

  // Blog page
  '/blog': {
    title: 'Blog - Thoughts & Tutorials',
    description:
      'Read my thoughts, tutorials, and insights on engineering, programming, and web development.',
    keywords: [
      'blog',
      'tutorials',
      'programming',
      'web development',
      'technical writing',
    ],
    ogImage: '/meta/blogs.png',
    twitterCard: 'summary_large_image',
  },

  // Resume page
  '/resume': {
    title: 'Resume - Professional CV',
    description: `View and download ${heroConfig.name}'s professional resume and CV. Technical skills, experience, and qualifications.`,
    keywords: [
      'resume',
      'cv',
      'professional',
      'skills',
      'qualifications',
      'download',
    ],
    ogImage: '/meta/resume.png',
    twitterCard: 'summary',
  },

  // Gears page
  '/gears': {
    title: 'Gears - My Setup & Tools',
    description:
      'Discover the tools, devices, and software I use to get my work done efficiently.',
    keywords: [
      'setup',
      'tools',
      'devices',
      'software',
      'productivity',
      'development environment',
    ],
    ogImage: '/meta/gears.png',
    twitterCard: 'summary_large_image',
  },

  // Setup page
  '/setup': {
    title: 'Setup Guide - VS Code Configuration',
    description:
      'Complete guide to setting up VS Code with my preferred configuration, extensions, and fonts for optimal development.',
    keywords: [
      'vscode',
      'setup',
      'configuration',
      'extensions',
      'development environment',
      'guide',
    ],
    ogImage: '/meta/setup.png',
    twitterCard: 'summary_large_image',
  },

  '/journey': {
    title: 'Journey - Learning and Milestones',
    description: 'A timeline of learning, projects, and milestones.',
    keywords: ['journey', 'learning', 'milestones', 'certificates'],
    ogImage: '/meta/hero.png',
    twitterCard: 'summary_large_image',
  },

  '/journey/certificates': {
    title: 'Certificates and Achievements',
    description: 'A curated list of certificates and notable achievements.',
    keywords: ['certificates', 'achievements', 'ssoc'],
    ogImage: '/meta/hero.png',
    twitterCard: 'summary_large_image',
  },
};

// Helper function to get metadata for a specific page
export function getPageMetadata(pathname: string): PageMeta {
  return (
    pageMetadata[pathname] ?? {
      title: 'Harshit Yadav',
      description: 'Software developer and content creator.',
      ogImage: '/meta/hero.png',
    }
  );
}

// Helper function to generate complete metadata object for Next.js
export function buildRouteMetadata(input: {
  pathname: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  index?: boolean;
  twitterCard?: 'summary' | 'summary_large_image';
  keywords?: string[];
}): Metadata {
  const canonical = canonicalUrl(input.pathname);
  const image = input.image || siteConfig.ogImage;
  const index = input.index !== false;

  return {
    metadataBase: new URL(siteConfig.url),
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    authors: [{ name: siteConfig.author.name, url: canonicalUrl('/') }],
    creator: siteConfig.author.name,
    openGraph: {
      type: input.type ?? 'website',
      url: canonical,
      title: input.title,
      description: input.description,
      siteName: siteConfig.title,
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: input.title,
        },
      ],
    },
    twitter: {
      card: input.twitterCard || 'summary_large_image',
      title: input.title,
      description: input.description,
      creator: siteConfig.author.twitter,
      images: [image],
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical,
    },
  };
}

export function generateMetadata(pathname: string): Metadata {
  const pageMeta = getPageMetadata(pathname);

  return buildRouteMetadata({
    pathname,
    title: pageMeta.title,
    description: pageMeta.description,
    image: pageMeta.ogImage,
    twitterCard: pageMeta.twitterCard,
    keywords: pageMeta.keywords,
  });
}
