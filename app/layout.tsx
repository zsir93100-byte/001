import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Breeze | Web Developer for Local Businesses — Fast, Modern Websites',
  description: 'I build fast, responsive websites for cafes, coaches, and small businesses. Next.js 15, TypeScript, and Tailwind CSS. Based in Luoyang, China.',
  metadataBase: new URL('https://main.breeze-portfolio.pages.dev'),
  openGraph: {
    title: 'Breeze | Web Developer for Local Businesses',
    description: 'Fast, modern websites for cafes, coaches, and small businesses. Built with Next.js 15 and TypeScript.',
    type: 'website',
    images: [{ url: '/og-image.svg', width: 1200, height: 630 }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
