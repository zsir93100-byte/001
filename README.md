# Personal Portfolio

A modern, responsive portfolio website built with Next.js 15 (App Router), Tailwind CSS, TypeScript, and Lucide React icons.

## Features

- Single-page portfolio layout with Hero, About, Skills, Projects, Testimonials, and Contact sections
- Light/dark mode toggle
- Responsive mobile-first design
- Semantic HTML and SEO-friendly metadata
- Lazy-loaded images for performance

## Project structure

- `app/` - Next.js App Router files
  - `layout.tsx` - root application layout and metadata
  - `page.tsx` - homepage sections and content
  - `globals.css` - Tailwind base styles and theme styles
- `components/` - reusable UI components
- `public/` - static assets for images and icons

## Setup

1. Install dependencies

```bash
npm install
```

2. Run locally

```bash
npm run dev
```

> If Turbopack causes CSS parsing issues, this project explicitly uses Webpack for local development.

3. Build for production

```bash
npm run build
```

4. Deploy to Vercel

Push this repository to GitHub and connect it in Vercel. The default settings work with Next.js App Router.

5. Contact form setup

To enable real message delivery from the contact form, configure email settings using environment variables.

- `CONTACT_DESTINATION_EMAIL` — the email address that should receive contact submissions.
- `SMTP_HOST` — your SMTP provider hostname.
- `SMTP_PORT` — your SMTP port (often `587` or `465`).
- `SMTP_USER` — your SMTP login username.
- `SMTP_PASS` — your SMTP login password.

When deploying to Vercel, add these variables in the Project Settings > Environment Variables.

6. Vercel deployment steps

- Sign in to https://vercel.com with your GitHub account.
- Create a new project and import this repository.
- Use the default framework preset for Next.js.
- Set the root directory to the project folder if needed.
- Deploy and copy the generated site URL.

> After deployment, use that URL in your Upwork profile, proposals, and resume.

## Customization

Replace the following placeholders with your actual information:

- `Your Name` - your name in header, title, and footer
- Skills array in `app/page.tsx`
- Projects array with your actual projects and links
- Contact information (email, LinkedIn, GitHub)
- Social media links in footer
- Replace placeholder images in `public/` folder
