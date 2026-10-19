'use client';

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { type Project } from '@/types/project';
import { motion } from 'motion/react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, { useState } from 'react';

import PlayCircle from '../svgs/PlayCircle';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

interface ProjectCardProps {
  project: Project;
  isPriority?: boolean;
}

export function ProjectCard({ project, isPriority = false }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  const statusColor = project.isWorking ? 'bg-emerald-500' : 'bg-red-500';
  const statusLabel = project.isWorking ? 'Live' : 'Building';

  const bgType = project.hoverBgType || 'ambient-blur';

  let bgStyle: React.CSSProperties = {};
  if (project.hoverBgImage) {
    bgStyle = {
      backgroundImage: 'url(' + project.hoverBgImage + ')',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  } else if (bgType === 'retro-sunburst') {
    bgStyle = {
      backgroundImage: `
        url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E"),
        repeating-conic-gradient(
          from 0deg at 50% 50%,
          #c54b34 0deg 18deg,
          #f2ebd9 18deg 36deg,
          #5a9597 36deg 54deg,
          #e58554 54deg 72deg,
          #e9b666 72deg 90deg
        )
      `,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  } else if (bgType === 'gradient') {
    bgStyle = {
      backgroundImage:
        'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
    };
  } else {
    bgStyle = {
      backgroundImage: `url('${project.image}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'blur(4px)',
    };
  }

  const hoverText = project.video ? 'Play Video' : 'View Project';
  const projectHref =
    project.details && project.projectDetailsPageSlug
      ? project.projectDetailsPageSlug
      : (project.link ?? project.github ?? '/projects');

  const imagePreviewContainer = (
    <motion.div
      className="relative flex aspect-[1.25] w-full flex-col overflow-hidden rounded-xl border border-black/5 bg-zinc-50/80 p-3.5 pb-0 shadow-sm transition-all duration-300 hover:border-black/10 hover:shadow-md sm:aspect-[1.4] sm:p-4 sm:pb-0 dark:border-white/5 dark:bg-[#09090b]/80 dark:hover:border-white/10"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Ambient/Pattern Hover Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={bgStyle}
        variants={{
          rest: { opacity: 0, scale: 1 },
          hover: { opacity: 1, scale: 1.05 },
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />

      <motion.span
        className="absolute top-4 left-4 z-30 text-[10px] font-bold tracking-widest text-zinc-500 uppercase dark:text-zinc-400"
        variants={{
          rest: {
            left: '1rem',
            top: '1rem',
            x: '0%',
            color: '#71717a',
            opacity: 0,
          },
          hover: {
            left: '50%',
            top: '25%',
            x: '-50%',
            color: '#ffffff',
            opacity: 1,
          },
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        {hoverText}
      </motion.span>

      {/* Video Overlay Dialog */}
      {project.video && (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <motion.div
              className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center group-hover:pointer-events-auto"
              variants={{
                rest: { scale: 0.5, opacity: 0 },
                hover: { scale: 1, opacity: 1 },
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
                delay: 0.05,
              }}
            >
              <div
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-white/90 shadow-lg backdrop-blur-sm transition-transform duration-200 hover:scale-110 active:scale-95 dark:border-zinc-700/50 dark:bg-zinc-800/90"
                onClick={(e) => {
                  e.stopPropagation();
                  setDialogOpen(true);
                }}
              >
                <div className="ml-0.5 flex h-4 w-4 items-center justify-center fill-current text-zinc-900 dark:text-zinc-100">
                  <PlayCircle />
                </div>
              </div>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="w-full max-w-4xl overflow-hidden rounded-xl border-0 bg-black p-0">
            <div className="aspect-video w-full">
              <video
                className="h-full w-full rounded-lg object-cover"
                src={project.video}
                autoPlay
                loop
                controls
              />
            </div>
            <DialogTitle className="sr-only">{project.title}</DialogTitle>
          </DialogContent>
        </Dialog>
      )}

      {/* Floating screenshot */}
      <motion.div
        className="absolute bottom-0 left-1/2 z-20 w-[85%] rounded-t-[10px] border border-b-0 border-black/5 bg-white p-0 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] dark:border-white/[0.15] dark:bg-[#0a0a0a] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.5)]"
        variants={{
          rest: { height: '78%', y: 0, x: '-50%' },
          hover: { height: '72%', y: 4, x: '-50%' },
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="size-full overflow-hidden rounded-t-[9px]">
          {project.imageLight && project.imageDark ? (
            <>
              <Image
                src={project.imageLight}
                alt={`${project.title} preview`}
                width={600}
                height={400}
                priority={isPriority}
                unoptimized
                className="size-full object-cover dark:hidden"
              />
              <Image
                src={project.imageDark}
                alt=""
                aria-hidden="true"
                width={600}
                height={400}
                priority={isPriority}
                unoptimized
                className="hidden size-full object-cover dark:block"
              />
            </>
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              width={600}
              height={400}
              priority={isPriority}
              sizes="(min-width: 768px) 17vw, calc(100vw - 2rem)"
              quality={70}
              className="size-full object-cover"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="group flex cursor-pointer flex-col">
      {project.video ? (
        imagePreviewContainer
      ) : (
        <Link href={projectHref}>{imagePreviewContainer}</Link>
      )}

      {/* Content Area directly below the wrapper */}
      <div className="mt-4 flex flex-col px-0.5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-0">
          <Link href={projectHref} className="group/title">
            <h3 className="text-[15px] leading-tight font-bold text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400">
              {project.title}
            </h3>
          </Link>

          <div className="flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/50 bg-white px-2 py-0.5 dark:border-zinc-800/50 dark:bg-zinc-900/50">
            <div className={`h-1.5 w-1.5 rounded-full ${statusColor}`} />
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {statusLabel}
            </span>
          </div>
        </div>

        <p className="mt-2 line-clamp-2 pr-2 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          {/* Tech icons wrapped in tooltips */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <div className="size-5 cursor-pointer text-zinc-400 transition-transform hover:scale-110 hover:text-zinc-800 md:size-4 dark:text-zinc-500 dark:hover:text-zinc-200">
                    {tech.icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{tech.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          {/* Details trigger link */}
          <Link
            href={projectHref}
            className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-800 sm:text-[12px] dark:hover:text-zinc-200"
          >
            View Project
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
