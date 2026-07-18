export interface Project {
  title: string;
  description: string;
  image: string;
  imageLight?: string;
  imageDark?: string;
  video?: string;
  link?: string;
  technologies: { name: string; icon: React.ReactNode }[];
  github?: string;
  live?: string;
  details: boolean;
  projectDetailsPageSlug: string;
  isWorking: boolean;
  hoverBgType?: 'retro-sunburst' | 'ambient-blur' | 'gradient';
  hoverBgImage?: string;
}

export interface ProjectCaseStudyFrontmatter {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  timeline: string;
  role: string;
  team?: string;
  status: 'completed' | 'in-progress' | 'archived';
  featured: boolean;
  challenges?: string[];
  learnings?: string[];
  isPublished: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
  content: string;
}

export interface ProjectCaseStudyPreview {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
}
