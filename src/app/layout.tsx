import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { cn } from '@/lib/utils';
import ChatWidget from '@/components/ChatWidget';
import { MotionConfig } from 'framer-motion';

export const metadata: Metadata = {
  title: 'Portfolio Dynamica | Expert Web Developer',
  description:
    'Professional portfolio of a world-class web developer. Specializing in Next.js, TypeScript, and modern web technologies to build stunning, high-performance applications.',
  openGraph: {
    title: 'Portfolio Dynamica | Expert Web Developer',
    description:
      'Explore projects and skills of a creative developer building the future of the web.',
    url: 'https://portfolio-dynamica-demo.vercel.app', // Placeholder URL
    siteName: 'Portfolio Dynamica',
    images: [
      {
        url: 'https://picsum.photos/seed/og-image/1200/630', // Placeholder OG image
        width: 1200,
        height: 630,
        alt: 'Portfolio Dynamica Open Graph Image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <MotionConfig reducedMotion="user">
          <Header />
          <main className="overflow-x-hidden">{children}</main>
          <Footer />
          <ChatWidget />
          <Toaster />
        </MotionConfig>
      </body>
    </html>
  );
}
