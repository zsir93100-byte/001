"use client";

import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

const skills = ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Figma', 'SEO', 'Accessibility'];
const techGrid = ['Next.js', 'TypeScript', 'Tailwind', 'React', 'Node', 'GraphQL', 'Contentful', 'Vercel'];

const projects = [
  {
    title: 'Campus Connect',
    description: 'A student community landing page for campus events and club updates, designed for clear navigation and fast interaction.',
    image: '/project-1.svg',
    tech: ['Next.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    title: 'StudySpace',
    description: 'A responsive learning hub concept built to showcase resources, schedules, and student collaboration tools.',
    image: '/project-2.svg',
    tech: ['React', 'TypeScript', 'CSS'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    title: 'LaunchKit',
    description: 'A polished landing page for event signups and product launches, focused on modern branding and conversion.',
    image: '/project-3.svg',
    tech: ['Next.js', 'SEO', 'Performance'],
    liveUrl: '#',
    githubUrl: '#'
  }
];

const testimonials = [
  {
    quote: 'They delivered a polished site with exceptional clarity and speed. The collaboration felt effortless.',
    name: 'Mia Chen',
    title: 'Founder, BrightPath'
  },
  {
    quote: 'The experience was professional, responsive, and creative. Our launch exceeded expectations.',
    name: 'Alex Rivera',
    title: 'Marketing Lead, Elevate+'
  },
  {
    quote: 'A calm, modern aesthetic with impressive attention to detail. Highly recommended for freelance web work.',
    name: 'Sophie Turner',
    title: 'Creative Director, Studio Nine'
  }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between py-4">
          <div className="text-lg font-semibold">Your Name</div>
          <button
            type="button"
            onClick={() => {
              const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
              document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
            }}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Toggle Theme
          </button>
        </header>

        <section className="grid gap-10 pb-16 pt-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <Sparkles className="h-4 w-4" />
              Designed for clarity, growth, and connection.
            </div>
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Breeze / Student / Web Developer</p>
              <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">Building polished student web projects with clean design and strong performance.</h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">As a student developer, I create responsive websites that balance modern design, accessibility, and fast-loading experiences for small teams, events, and personal brands.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-100">
                Contact
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-sky-200 to-indigo-100 opacity-70 blur-3xl dark:from-slate-700 dark:to-slate-900"></div>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-50 p-1 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              <img src="/avatar.svg" alt="Your Name Avatar" className="h-[28rem] w-full object-cover" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="about" className="space-y-10 py-16">
          <SectionHeading eyebrow="About" title="A thoughtful approach to digital presence." />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
            <div className="prose max-w-none text-slate-600 dark:text-slate-300 prose-headings:text-slate-950 dark:prose-headings:text-white prose-p:leading-8">
              <p>With deep experience in web development and brand-focused coaching, I create websites that are both strategic and elegant. My work blends clean interaction design, fast front-end performance, and a calm visual language so visitors feel confident and connected instantly.</p>
              <p>I partner with founders, coaches, and creative teams to translate their values into online experiences that support growth, discovery, and meaningful conversations.</p>
            </div>
            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-950/70">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Core strengths</p>
                {skills.map((skill) => (
                  <div key={skill} className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-900 dark:text-white">
                      <span>{skill}</span>
                      <span>90%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className="h-full rounded-full bg-slate-950 transition dark:bg-white" style={{ width: '90%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-10 py-16">
          <SectionHeading eyebrow="Skills" title="Tools and technologies I use daily." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techGrid.map((tech) => (
              <div key={tech} className="rounded-3xl border border-slate-200 bg-white/80 p-6 text-center shadow-soft transition hover:-translate-y-1 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="mt-5 text-base font-semibold text-slate-950 dark:text-white">{tech}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-10 py-16">
          <SectionHeading eyebrow="Projects" title="Selected work with meaningful impact." />
          <div className="grid gap-6 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-10 py-16">
          <SectionHeading eyebrow="Testimonials" title="What collaborators say." />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-950/70">
                <p className="text-slate-600 dark:text-slate-300">"{item.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-950 dark:text-white">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-10 py-16">
          <SectionHeading eyebrow="Contact" title="Let's build something that feels right." />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/70">
              <p className="text-lg text-slate-600 dark:text-slate-300">Reach out for new projects, collaborations, or a friendly conversation about web development and student-led digital work.</p>
              <div className="grid gap-4 text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-3"><Mail className="h-4 w-4" /> zsir93100@gmail.com</p>
                <p className="flex items-center gap-3"><Linkedin className="h-4 w-4" /> linkedin.com/in/breeze</p>
                <p className="flex items-center gap-3"><Github className="h-4 w-4" /> github.com/zsir93100-byte</p>
              </div>
            </div>
            <form className="space-y-5 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/70">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-900 dark:text-slate-100">Name</label>
                <input id="name" type="text" className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-slate-800" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-900 dark:text-slate-100">Email</label>
                <input id="email" type="email" className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-slate-800" placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-900 dark:text-slate-100">Message</label>
                <textarea id="message" rows={5} className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-slate-800" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Send Message</button>
            </form>
          </div>
        </section>

        <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p>© {new Date().getFullYear()} Breeze. Built for clarity and connection.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="transition hover:text-sky-600">Dribbble</a>
              <a href="#" className="transition hover:text-sky-600">Twitter</a>
              <a href="#" className="transition hover:text-sky-600">Instagram</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
