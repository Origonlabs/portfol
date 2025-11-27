import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { cn } from '@/lib/utils';
import ChatWidget from '@/components/ChatWidget';
import { MotionConfig } from 'framer-motion';

export const metadata: Metadata = {
  title: 'Agrufino Guzman | Sistemas, Edge y Producto',
  description:
    'Portafolio de Agrufino Guzman: diseño y despliegue de sistemas web premium con rendimiento edge, IA y obsesión por el detalle.',
  openGraph: {
    title: 'Agrufino Guzman | Sistemas, Edge y Producto',
    description:
      'Explora cómo Agrufino crea experiencias multisuperficie con precisión, ritmo y pulcritud.',
    url: 'https://agrufino.dev', // URL de referencia
    siteName: 'Agrufino Guzman',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        width: 1200,
        height: 630,
        alt: 'Vista previa del portafolio de Agrufino Guzman',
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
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
