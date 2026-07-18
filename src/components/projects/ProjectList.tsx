import { type Project } from '@/types/project';
import React from 'react';

import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
  projects: Project[];
  className?: string;
}

export function ProjectList({ projects, className }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">No projects found.</p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 md:gap-y-6 ${className || ''}`}
    >
      {projects.map((project: Project, index: number) => (
        <ProjectCard
          key={project.title}
          project={project}
          isPriority={index < 2}
        />
      ))}
    </div>
  );
}
