import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Breeze | Student Web Developer',
  description: 'Student portfolio for Breeze, aspiring web developer and modern front-end designer. Showcasing responsive projects, skills, and contact information.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Breeze | Student Web Developer',
    description: 'Student portfolio for Breeze, aspiring web developer and modern front-end designer.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
