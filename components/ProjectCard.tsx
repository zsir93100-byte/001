import type { ReactNode } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
}

export function ProjectCard({ title, description, image, tech, liveUrl, githubUrl }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-soft transition hover:-translate-y-1 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950/70 dark:hover:border-slate-500">
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img src={image} alt={title} className="h-64 w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
        </div>
        <p className="text-slate-600 dark:text-slate-300">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={liveUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-900 transition hover:text-sky-600 dark:text-white dark:hover:text-sky-400">
            Live Demo
          </a>
          <a href={githubUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-900 transition hover:text-sky-600 dark:text-white dark:hover:text-sky-400">
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
