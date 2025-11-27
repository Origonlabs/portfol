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
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: cardRef });

  return (
    <div ref={cardRef}>
        <Card className="project-card w-full overflow-hidden shadow-2xl bg-secondary/20 border-border/50">
        <div className="grid md:grid-cols-2">
            <div className="relative min-h-[300px] md:min-h-0">
            {project.image && (
                <Image
                src={project.image.imageUrl}
                alt={project.image.description}
                fill
                className="object-cover"
                data-ai-hint={project.image.imageHint}
                sizes="(max-width: 768px) 100vw, 50vw"
                />
            )}
            </div>
            <div className="p-8 flex flex-col justify-center">
            <h3 className="font-headline text-2xl font-bold text-foreground">{project.title}</h3>
            <p className="mt-3 text-muted-foreground">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech: string) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
                <Button asChild variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </a>
                </Button>
                <Button asChild variant="ghost">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Code
                </a>
                </Button>
            </div>
            </div>
        </div>
        </Card>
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
                text="Featured Projects"
                className="font-headline text-3xl md:text-4xl font-bold mb-12 tracking-tight text-center"
            />
            <div className="space-y-16">
                {projects.map((project, index) => (
                    <ProjectCard project={project} index={index} key={project.title} />
                ))}
            </div>
        </div>
    </section>
  );
};

export default ProjectsSection;
