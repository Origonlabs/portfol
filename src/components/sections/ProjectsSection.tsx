'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, ScrollTrigger } from '@/lib/gsap';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const projects = [
  {
    title: 'Project Zenith',
    description: 'An enterprise-level SaaS platform for project management, featuring real-time collaboration, advanced analytics, and a fully-responsive interface.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Prisma'],
    image: PlaceHolderImages.find((p) => p.id === 'project-1'),
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Flow Mobile',
    description: 'A cross-platform mobile application for mindfulness and meditation. Designed with a calming UI and integrated with native device features.',
    technologies: ['React Native', 'Firebase', 'GSAP', 'Redux'],
    image: PlaceHolderImages.find((p) => p.id === 'project-2'),
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'DataViz Dashboard',
    description: 'A powerful data visualization tool for financial analysts, capable of rendering complex datasets with interactive charts and real-time updates.',
    technologies: ['React', 'D3.js', 'Node.js', 'WebSocket'],
    image: PlaceHolderImages.find((p) => p.id === 'project-3'),
    liveUrl: '#',
    githubUrl: '#',
  },
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      y: 100,
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: cardRef });

  return (
    <Card ref={cardRef} className={cn(
      "project-card w-full max-w-4xl mx-auto overflow-hidden shadow-2xl glass-card",
      "transition-transform duration-500 ease-out hover:!scale-105 hover:!opacity-100"
      )}>
      <div className="grid md:grid-cols-2">
        <div className="p-8 flex flex-col justify-center">
          <h3 className="font-headline text-3xl font-bold text-primary-foreground">{project.title}</h3>
          <p className="mt-4 text-muted-foreground">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech: string) => (
              <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <Button asChild variant="default">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> View Project
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> Code
              </a>
            </Button>
          </div>
        </div>
        <div className="relative min-h-[300px] md:min-h-0">
          {project.image && (
            <Image
              src={project.image.imageUrl}
              alt={project.image.description}
              fill
              className="object-cover"
              data-ai-hint={project.image.imageHint}
            />
          )}
        </div>
      </div>
    </Card>
  );
};

const ProjectsSection = () => {
  const component = useRef<HTMLElement>(null);
  
  useGSAP(() => {
      const cards = gsap.utils.toArray<HTMLDivElement>('.project-card');
      
      ScrollTrigger.create({
        trigger: component.current,
        start: 'top top',
        end: () => `+=${(cards.length) * window.innerHeight * 0.7}`,
        pin: '.projects-sticky-content',
        scrub: 1,
        anticipatePin: 1,
      });

      cards.forEach((card, i) => {
        if (i === 0) return; // First card is already visible
        gsap.fromTo(card, {
          yPercent: 120,
          scale: 0.8,
          opacity: 0.8
        }, {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: component.current,
            start: () => `top+=${i * window.innerHeight * 0.7} top`,
            end: () => `top+=${(i + 0.5) * window.innerHeight * 0.7} top`,
            scrub: true,
            // markers: true,
          }
        });
      });

       ScrollTrigger.create({
        trigger: component.current,
        start: 'top top',
        end: () => `+=${(cards.length-1) * 100}`,
        scrub: true,
        onUpdate: self => {
            const progress = self.progress;
            const total = cards.length;
            const currentCard = Math.floor(progress * total);
            
            cards.forEach((card, i) => {
                const isCurrent = i === currentCard;
                const isPast = i < currentCard;

                gsap.to(card, {
                    scale: isPast ? 1 - (currentCard - i) * 0.05 : 1,
                    opacity: isPast ? 0 : 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
        }
    });

    }, { scope: component });


  return (
    <section id="projects" ref={component} className="relative min-h-[300vh] py-20 md:py-32">
        <div className="projects-sticky-content h-screen w-full flex flex-col items-center justify-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12 text-center">
              Featured Projects
            </h2>
            <div className="relative w-full h-[60vh] flex items-center justify-center">
                {projects.map((project, index) => (
                    <div key={project.title} className="absolute inset-0 flex items-center justify-center">
                      <ProjectCard project={project} index={index} />
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default ProjectsSection;
