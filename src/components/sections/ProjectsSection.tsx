'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, ScrollTrigger } from '@/lib/gsap';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import AnimatedText from '@/components/ui/AnimatedText';

const projects = [
  {
    title: 'Commerce.OS',
    description:
      'Sistema de comercio personalizado en el edge con ruteo localizado, merchandising inteligente e instrumentación lista para usar.',
    technologies: ['Next.js App Router', 'Edge Config', 'Turbopack', 'Stripe', 'CMS primitives'],
    image: PlaceHolderImages.find((p) => p.id === 'project-1'),
    liveUrl: 'https://vercel.com/templates/next.js/commerce',
    githubUrl: 'https://github.com/vercel/commerce',
  },
  {
    title: 'Realtime Studio',
    description:
      'Lienzo colaborativo con React Server Components, Liveblocks y Vercel KV para presencia, anotaciones y reproducción.',
    technologies: ['React Server Components', 'Liveblocks', 'Vercel KV', 'Framer Motion'],
    image: PlaceHolderImages.find((p) => p.id === 'project-2'),
    liveUrl: 'https://vercel.com/liveblocks/realtime-collaboration',
    githubUrl: 'https://github.com/liveblocks/liveblocks',
  },
  {
    title: 'DataOps Console',
    description:
      'Consola de observabilidad para equipos de plataforma que combina tableros en streaming, middleware edge y acceso seguro a datos.',
    technologies: ['Next.js', 'Edge Middleware', 'GSAP', 'WebGL overlays'],
    image: PlaceHolderImages.find((p) => p.id === 'project-3'),
    liveUrl: 'https://vercel.com/templates/next.js/admin-dashboard',
    githubUrl: 'https://github.com/vercel/nextjs-dashboard',
  },
];

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      y: 120,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: cardRef });

  return (
    <div ref={cardRef} className="project-card vercel-panel overflow-hidden">
      <div className="grid gap-8 lg:grid-cols-2 p-8">
        <div className="flex flex-col justify-center text-left">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground/70">Caso 0{index + 1}</p>
          <h3 className="mt-3 font-headline text-3xl font-bold text-foreground">{project.title}</h3>
          <p className="mt-4 text-muted-foreground">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech: string) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Ver demo
              </a>
            </Button>
            <Button asChild variant="ghost">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Código
              </a>
            </Button>
          </div>
        </div>
        <div className="relative min-h-[260px]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent blur-2xl" />
          {project.image && (
            <Image
              src={project.image.imageUrl}
              alt={project.image.description}
              fill
              className="rounded-3xl object-cover"
              data-ai-hint={project.image.imageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const component = useRef<HTMLElement>(null);
  
  return (
    <section id="projects" ref={component} className="py-20 md:py-32">
        <div className="container mx-auto px-4">
            <AnimatedText
                el="h2"
                text="Implementaciones de Referencia"
                className="font-headline text-3xl md:text-4xl font-bold mb-12 tracking-tight text-center"
            />
            <div className="space-y-10">
                {projects.map((project, index) => (
                    <ProjectCard project={project} index={index} key={project.title} />
                ))}
            </div>
        </div>
    </section>
  );
};

export default ProjectsSection;
