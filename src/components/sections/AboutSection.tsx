'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedText from '@/components/ui/AnimatedText';

const principles = [
  {
    title: 'Sistemas antes que páginas',
    description:
      'Cada engagement inicia con tokens, tipografías, layouts e interacciones que escalan más allá de un solo release.',
  },
  {
    title: 'Edge por defecto',
    description:
      'Ruteo, middleware, KV y pipelines de streaming se definen desde el comienzo para garantizar latencia y resiliencia.',
  },
  {
    title: 'Rituales transparentes',
    description:
      'Storyboards, Looms, entornos de preview y acuerdos de trabajo mantienen alineados a los stakeholders.',
  },
];

const telemetry = [
  { label: 'First Input Delay promedio', value: '<40ms' },
  { label: 'Sistemas de diseño lanzados', value: '15' },
  { label: 'Cadencia de lanzamiento', value: 'quincenal' },
];

const releases = [
  {
    year: '2024',
    label: 'Commerce.OS Kit',
    detail: 'Starter multipaís con hidratación selectiva y merchandising impulsado por IA en el edge.',
  },
  {
    year: '2023',
    label: 'Live Preview Network',
    detail: 'Infraestructura de previews basada en Edge Config para equipos distribuidos de diseño e ingeniería.',
  },
  {
    year: '2022',
    label: 'Playbook Codex',
    detail: 'Documenté los rituales de entrega: KPIs, revisiones e instrumentación con rigor tipo Vercel.',
  },
];

const AboutSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
        gsap.from(containerRef.current, {
            opacity: 0,
            y: 50,
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
            }
        });
    },
    { scope: containerRef }
  );

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <AnimatedText
              el="h2"
              text="Una práctica guiada por pensamiento sistémico"
              className="font-headline text-3xl md:text-4xl font-bold mb-6 tracking-tight"
            />
            <div className="space-y-4 text-base text-muted-foreground max-w-xl">
              <p>
                Como CEO de Opendex, dirijo productos propios que buscan esa sensación inevitable: experiencias editoriales,
                medibles y con fundamentos técnicos sólidos. Mi formación une dirección de arte y arquitectura de sistemas.
              </p>
              <p>
                Cada iniciativa se gestiona como un producto interno: definimos KPIs, instrumentación, cadencias y la pila edge desde el inicio.
                Solo exploramos alianzas corporativas que sumen a la visión de Opendex, no proyectos particulares.
              </p>
            </div>
            <div className="mt-10 grid gap-6">
              {principles.map((principle) => (
                <div key={principle.title} className="vercel-panel p-6">
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground/70">{principle.title}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <div className="vercel-panel p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground/70">TELEMETRÍA</p>
              <div className="mt-6 grid gap-4">
                {telemetry.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="text-lg font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="vercel-panel p-8">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground/70">LANZAMIENTOS</p>
              <div className="mt-6 space-y-6">
                {releases.map((item) => (
                  <div key={item.year} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-muted-foreground">{item.year}</p>
                      <span className="h-px flex-1 mx-4 bg-white/10" />
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/60">{item.label}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
