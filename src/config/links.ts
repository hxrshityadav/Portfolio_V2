import { resumeConfig } from './Resume';

export const linksHeroConfig = {
  name: 'Harshit Yadav',
  avatar: '/assets/avatar.png',
  bio: 'Building apps, creating content, and documenting my journey in tech, fitness, and entrepreneurship.',
  statusBadges: [
    'Final Year CSE Student',
    'Java • Spring Boot • AI'
  ]
};

export const primaryActions = [
  {
    label: 'Resume',
    icon: '📄',
    href: resumeConfig.url,
    external: true,
  },
  {
    label: 'Portfolio',
    icon: '🌐',
    href: '/',
    external: false,
  },
  {
    label: 'Newsletter',
    icon: '📬',
    href: 'https://hxrshit.substack.com/',
    external: true,
  },
  {
    label: 'Work With Me',
    icon: '🤝',
    href: '/contact',
    external: false,
  },
];

export const socialLinks = [
  {
    platform: 'LinkedIn',
    description: 'Tech insights and career updates',
    href: 'https://www.linkedin.com/in/hxrshityadav/',
    iconName: 'LinkedIn',
  },
  {
    platform: 'GitHub',
    description: 'Open-source projects and code',
    href: 'https://github.com/HxrshitYadav',
    iconName: 'GitHub',
  },
  {
    platform: 'Twitter/X',
    description: 'Daily thoughts and build-in-public updates',
    href: 'https://x.com/HxrshitYadav',
    iconName: 'X',
  },
  {
    platform: 'Instagram',
    description: 'Fitness, lifestyle, and behind-the-scenes',
    href: 'https://instagram.com/HxrshitYadav',
    iconName: 'Instagram',
  },
  {
    platform: 'YouTube',
    description: 'Coding tutorials and tech vlogs',
    href: 'https://youtube.com/@hxrshityadav',
    iconName: 'YouTube',
  },
  {
    platform: 'Telegram',
    description: 'Community updates and chat',
    href: 'https://t.me/HxrshitYadav',
    iconName: 'Telegram',
  },
];

export const contentLinks = [
  {
    title: 'Latest Blog',
    description: 'Read my latest essays and tutorials',
    href: '/blog',
  },
  {
    title: 'Project Discipline',
    description: 'Explore my featured open-source work',
    href: '/projects',
  },
  {
    title: 'Best Resources',
    description: 'Tools and templates I highly recommend',
    href: '/gears',
  },
  {
    title: 'Android Projects',
    description: 'Showcase of my mobile applications',
    href: '/projects',
  },
  {
    title: 'DSA Roadmap',
    description: 'Master Data Structures & Algorithms',
    href: '/blog',
  },
  {
    title: 'Java Notes',
    description: 'Comprehensive guides on Java and Spring Boot',
    href: '/blog',
  },
];

export const opportunityLinks = [
  {
    title: 'Freelance',
    description: "Need a developer? Let's build together.",
    href: '/contact',
    ctaText: 'Hire Me',
  },
  {
    title: 'Sponsorships',
    description: 'Want to collaborate? Partner on content and projects.',
    href: '/contact',
    ctaText: 'Sponsor',
  },
  {
    title: 'Mentorship',
    description: 'Book a guidance session. Career advice and project review.',
    href: '/contact',
    ctaText: 'Book Session',
  },
  {
    title: 'Contact',
    description: 'Email me directly for general queries.',
    href: 'mailto:hello@harshityadav.dev',
    ctaText: 'Email Me',
  },
];
