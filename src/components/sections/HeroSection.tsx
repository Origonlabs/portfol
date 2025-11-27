'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import { ArrowDown, Play } from 'lucide-react';

const stats = [
  { label: 'Programas entregados', value: '320+' },
  { label: 'Presupuestos de rendimiento cumplidos', value: '99.4%' },
  { label: 'Mercados lanzados', value: '38' },
];

const modules = [
  {
    title: 'Sistema Operativo de Experiencias',
    description:
      'Tokens, tipografías y coreografías de contenido pensadas para perdurar más allá del lanzamiento.',
  },
  {
    title: 'Capa Edge + IA',
    description:
      'Middleware, KV y servicios de IA embebidos para personalizar de forma segura a gran escala.',
  },
  {
    title: 'Observabilidad y Rituales',
    description:
      'Telemetría, previas y cadencias de revisión que mantienen alineados a equipos distribuidos.',
  },
];

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from(
        '.hero-title .char',
        {
          yPercent: 120,
          stagger: 0.02,
          duration: 1,
          ease: 'power4.out',
        },
        0
      )
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, 0.5)
        .from('.hero-buttons', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, 0.7)
        .from('.hero-metric', { opacity: 0, y: 30, stagger: 0.1, duration: 0.6 }, 0.95)
        .from('.hero-module', { opacity: 0, y: 40, stagger: 0.12, duration: 0.6 }, 1.1);
    },
    { scope: containerRef }
  );

  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };
  
  const handleScrollTo = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    gsap.to(window, { duration: 1.5, scrollTo: selector, ease: 'power3.inOut' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex items-center justify-center min-h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-background hero-grid">
        <div className="hero-gradient" />
        <div className="orb top-24 left-10 w-40 h-40 bg-emerald-400/30" />
        <div className="orb bottom-16 right-12 w-56 h-56 bg-purple-500/30" />
      </div>

      <div className="container mx-auto px-4">
        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Agrufino Guzman · CEO de Opendex
          </span>
          <h1 className="hero-title mt-6 font-headline text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight !leading-[1.05]">
            <span className="block overflow-hidden">{splitText('Diseño')}</span>
            <span className="block overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-purple-200">
              {splitText('Entrega. Escala.')}
            </span>
          </h1>
          <p className="hero-subtitle mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Lidero Opendex, donde diseñamos y operamos sistemas de producto propios con estándares de clase mundial:
            narrativa editorial, rendimiento medible y confiabilidad edge potenciados por IA.
          </p>
          <div className="hero-buttons mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" className="rounded-full px-8" asChild>
              <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')}>
                Ver iniciativas de Opendex
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full px-8" asChild>
              <a href="#about" onClick={(e) => handleScrollTo(e, '#about')}>
                Filosofía y sistema <Play className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full px-8" asChild>
              <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')}>
                Alianzas corporativas <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-metric vercel-panel p-6 text-left">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{stat.label}</p>
              <p className="mt-3 text-3xl font-headline font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {modules.map((module) => (
            <div key={module.title} className="hero-module vercel-panel p-6 text-left">
              <p className="text-sm font-semibold text-foreground">{module.title}</p>
              <p className="mt-3 text-sm text-muted-foreground">{module.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
