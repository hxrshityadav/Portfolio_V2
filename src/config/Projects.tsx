import Java from '@/components/technologies/Java';
import JavaScript from '@/components/technologies/JavaScript';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import ReactIcon from '@/components/technologies/ReactIcon';
import SpringBoot from '@/components/technologies/SpringBoot';
import TailwindCss from '@/components/technologies/TailwindCss';
import { Project } from '@/types/project';
import { Database } from 'lucide-react';

export const projects: Project[] = [
  {
    title: 'ResuMate: AI Resume Builder',
    description:
      'A powerful AI-driven resume builder that helps users craft professional resumes instantly.',
    image: '/project/resumate.png',
    imageLight: '/project/resumate-light.png',
    imageDark: '/project/resumate-dark.png',

    link: 'https://resumate-olive.vercel.app/',
    technologies: [
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Java', icon: <Java key="java" /> },
      { name: 'Spring Boot', icon: <SpringBoot key="springboot" /> },
      {
        name: 'SupaBase',
        icon: <Database className="size-4" key="supabase" />,
      },
    ],
    github: 'https://github.com/hxrshityadav/ResuMate',
    live: 'https://resumate-olive.vercel.app/',
    details: false,
    projectDetailsPageSlug: '/projects/ai-resume-builder',
    isWorking: true,
    hoverBgType: 'retro-sunburst',
    hoverBgImage: '/project/resumate-background.png',
  },
  {
    title: 'Snipr: URL Shortener',
    description:
      'A blazing fast URL shortener service built with a robust Spring Boot backend.',
    image: '/project/snipr-light.png',
    imageLight: '/project/snipr-light.png',
    imageDark: '/project/snipr-dark.png',
    technologies: [
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Java', icon: <Java key="java" /> },
      { name: 'Spring Boot', icon: <SpringBoot key="springboot" /> },
      {
        name: 'PostgreSQL',
        icon: (
          <span
            key="postgresql"
            className="block size-full grayscale [&_svg]:size-full"
          >
            <PostgreSQL />
          </span>
        ),
      },
    ],
    details: false,
    projectDetailsPageSlug: '/projects/url-shortner',
    isWorking: false,
    hoverBgType: 'retro-sunburst',
    hoverBgImage: '/project/url-shortener-background.png',
  },
];
