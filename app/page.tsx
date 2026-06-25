"use client";

import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { ContactForm } from '../components/ContactForm';
import { SectionHeading } from '../components/SectionHeading';

const skills = ['Next.js 15 (App Router)', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'React', 'Linux', 'STM32', 'Network Programming'];
const techGrid = ['Next.js 15', 'Tailwind CSS', 'shadcn/ui', 'TypeScript', 'React', 'Linux', 'STM32', 'Network'];

const services = [
  { title: 'Brochure Websites', description: 'Responsive multi-section sites for cafes, restaurants, and local businesses — menu, location, booking, and contact.', icon: '🏪' },
  { title: 'Portfolio & Personal Brand', description: 'Clean, professional portfolio sites for coaches, creators, freelancers, and solo entrepreneurs.', icon: '💼' },
  { title: 'Product Showcases', description: 'Lightweight e-commerce style showcases with product filtering, galleries, and newsletter signups.', icon: '🛍️' },
  { title: 'Booking & Landing Pages', description: 'Conversion-focused landing pages with forms, calendar integration, and mobile-first design.', icon: '📋' },
  { title: 'Front-end Development', description: 'Pixel-perfect Next.js, TypeScript, and Tailwind CSS implementation from Figma or reference designs.', icon: '⚛️' },
  { title: 'Website Redesign', description: 'Modernize existing sites with faster load times, better UX, responsive layouts, and dark mode.', icon: '🔄' }
];

const projects = [
  {
    title: 'Sunflower Cafe',
    description: 'A cafe website built as a practice project — demonstrates online menu design, map integration, reservation CTA patterns, and responsive mobile-first layout for local food businesses.',
    image: '/project-1.svg',
    tech: ['Next.js 15', 'Tailwind CSS', 'i18n 中/EN', 'Responsive'],
    liveUrl: 'https://25973c18.sunflower-cafe.pages.dev',
    githubUrl: 'https://github.com/zsir93100-byte/sunflower-cafe'
  },
  {
    title: 'IronPath Coaching',
    description: 'A fitness coach branding page built as a practice project — class schedule layout, transformation gallery, WeChat-integrated booking flow, and pricing page design.',
    image: '/project-2.svg',
    tech: ['Next.js', 'TypeScript', 'shadcn/ui', 'Calendly'],
    liveUrl: 'https://e297565e.ironpath-coaching.pages.dev',
    githubUrl: 'https://github.com/zsir93100-byte/ironpath-coaching'
  },
  {
    title: 'Loom & Petal',
    description: 'A handmade goods showcase built as a practice project — product category filtering, Instagram-style gallery, email waitlist sign-up, and fully responsive product pages.',
    image: '/project-3.svg',
    tech: ['React', 'Tailwind CSS', 'EmailJS', 'Mobile-first'],
    liveUrl: 'https://bef396c6.loom-and-petal.pages.dev',
    githubUrl: 'https://github.com/zsir93100-byte/loom-and-petal'
  }
];

const approach = [
  { step: '01', title: 'Understand your goals', description: 'We start with a conversation — who are your customers, what do they need, and what action do you want them to take? I listen before I code.' },
  { step: '02', title: 'Design & prototype', description: 'I create a clean, mobile-first design that matches your brand. You see a working preview before we commit to the full build.' },
  { step: '03', title: 'Build with modern tools', description: 'Next.js 15, TypeScript, and Tailwind CSS — fast load times, responsive on all devices, and easy for you to update later.' },
  { step: '04', title: 'Launch & support', description: 'I handle deployment, domain setup, and SSL. After launch, I stay available for updates, tweaks, and questions.' }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between py-4">
          <div className="text-lg font-semibold">Breeze</div>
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
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Breeze / Web Developer / Open to Freelance</p>
              <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">I build fast, beautiful websites for local businesses, creators, and founders.</h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">Next.js 15, Tailwind CSS, and TypeScript — brochure sites, portfolio pages, booking systems, and product showcases delivered pixel-perfect and mobile-ready.</p>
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
              <img src="/avatar.jpg" alt="Breeze — Web Developer" className="h-[28rem] w-full object-cover" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="about" className="space-y-10 py-16">
          <SectionHeading eyebrow="About" title="A thoughtful approach to digital presence." />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
            <div className="prose max-w-none text-slate-600 dark:text-slate-300 prose-headings:text-slate-950 dark:prose-headings:text-white prose-p:leading-8">
              <p>I&apos;m a front-end web developer based in Luoyang, China, currently studying computer science at Luoyang Normal University. I specialize in building fast, polished, responsive websites for small businesses, coaches, creators, and solo entrepreneurs using Next.js 15, TypeScript, and Tailwind CSS.</p>
              <p>What sets me apart: I bring a systems-level mindset from my background in embedded development (STM32), Linux, and network programming. I don&apos;t just make things look good — I obsess over page speed, accessibility, conversion rates, and real business outcomes. Every site I deliver is built to help my clients grow.</p>
              <p><strong className="text-slate-900 dark:text-white">🟢 Open to freelance opportunities</strong> — websites, landing pages, redesigns, and front-end development. Let&apos;s talk about your project.</p>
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

        <section id="services" className="space-y-10 py-16">
          <SectionHeading eyebrow="Services" title="What I can build for you." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="text-2xl">{s.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.description}</p>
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

        <section id="process" className="space-y-10 py-16">
          <SectionHeading eyebrow="How I Work" title="From conversation to launch — a clear process." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => (
              <div key={item.step} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-950/70">
                <span className="text-3xl font-bold text-slate-200 dark:text-slate-700">{item.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-10 py-16">
          <SectionHeading eyebrow="Contact" title="Let's build something that feels right." />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/70">
              <p className="text-lg text-slate-600 dark:text-slate-300">Currently available for freelance projects — websites, landing pages, redesigns, and front-end development. Whether you&apos;re a local business needing an online presence or a founder with a vision, let&apos;s make it real.</p>
              <div className="grid gap-4 text-sm text-slate-600 dark:text-slate-300">
                <a href="mailto:zsir93100@gmail.com" className="flex items-center gap-3 transition hover:text-sky-600"><Mail className="h-4 w-4" /> zsir93100@gmail.com</a>
                <a href="https://www.linkedin.com/in/%E4%BA%BA%E4%BA%88-%E5%BC%A0-842330418" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-sky-600"><Linkedin className="h-4 w-4" /> LinkedIn Profile</a>
                <a href="https://github.com/zsir93100-byte" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-sky-600"><Github className="h-4 w-4" /> github.com/zsir93100-byte</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p>© {new Date().getFullYear()} Breeze. Built for clarity and connection. Projects shown are practice work — I'm actively seeking my first client collaboration.</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/zsir93100-byte" target="_blank" rel="noreferrer" className="transition hover:text-sky-600">GitHub</a>
              <a href="https://www.linkedin.com/in/%E4%BA%BA%E4%BA%88-%E5%BC%A0-842330418" target="_blank" rel="noreferrer" className="transition hover:text-sky-600">LinkedIn</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
