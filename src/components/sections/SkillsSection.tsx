'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import {
  Code,
  Database,
  Palette,
  Cloud,
  TerminalSquare,
  Sparkles,
  Figma,
} from 'lucide-react';
import ReactIcon from '../icons/ReactIcon';
import NextJsIcon from '../icons/NextJsIcon';
import TypeScriptIcon from '../icons/TypeScriptIcon';
import AnimatedText from '../ui/AnimatedText';


const skillCategories = [
  {
    name: 'Sistemas de Experiencia',
    icon: Palette,
    skills: [
      { name: 'Next.js App Router', icon: NextJsIcon },
      { name: 'Tokens de diseño y theming', icon: Sparkles },
      { name: 'Motion (GSAP / Framer)', icon: Sparkles },
      { name: 'Superficies 3D y WebGL', icon: Sparkles },
      { name: 'Plataformas de contenido (Sanity / Contentful)', icon: TerminalSquare },
    ],
  },
  {
    name: 'Ingeniería de Plataforma',
    icon: Cloud,
    skills: [
      { name: 'Edge Middleware & Config', icon: Cloud },
      { name: 'Orquestación serverless', icon: TerminalSquare },
      { name: 'Streaming de datos (PlanetScale / Neon / KV)', icon: Database },
      { name: 'Observabilidad y trazas', icon: TerminalSquare },
      { name: 'Infraestructura CI/CD + previews', icon: Cloud },
    ],
  },
  {
    name: 'Capa de Inteligencia',
    icon: Sparkles,
    skills: [
      { name: 'Vercel AI SDK / Genkit', icon: Sparkles },
      { name: 'Personalización en el edge', icon: Sparkles },
      { name: 'Experimentación y feature flags', icon: TerminalSquare },
      { name: 'Búsqueda y recomendaciones', icon: Database },
      { name: 'Guardrails y evaluación de LLM', icon: TerminalSquare },
    ],
  },
  {
    name: 'Oficio y Colaboración',
    icon: Code,
    skills: [
      { name: 'TypeScript en todo el stack', icon: TypeScriptIcon },
      { name: 'Playbooks Diseño <> Dev', icon: Figma },
      { name: 'Storybook y pruebas visuales', icon: Code },
      { name: 'Presupuestos de performance', icon: TerminalSquare },
      { name: 'Barridos de accesibilidad', icon: TerminalSquare },
    ],
  },
];

const SkillsSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.skill-item', {
        opacity: 0,
        scale: 0.8,
        y: 20,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="skills" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <AnimatedText
            el="h2"
            text="Capacidades y Superficies"
            className="font-headline text-3xl md:text-4xl font-bold mb-12 tracking-tight text-center"
        />
        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div key={category.name} className="skill-category vercel-panel p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">{category.name}</h3>
              <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-item flex items-center gap-3">
                      <skill.icon className="h-5 w-5" style={{ color: skill.color || 'hsl(var(--muted-foreground))' }}/>
                      <p className="text-sm font-medium text-muted-foreground">{skill.name}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
