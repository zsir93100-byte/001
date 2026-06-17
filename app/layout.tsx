import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name | Portfolio',
  description: 'Professional portfolio for Your Name, Freelance Web Developer and Life Coach. Modern single-page site with projects, skills, and contact.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Your Name | Portfolio',
    description: 'Professional portfolio for Your Name, Freelance Web Developer and Life Coach.',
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
