import type { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-950/70 dark:hover:border-slate-500">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white transition group-hover:bg-slate-900 group-hover:text-white">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
