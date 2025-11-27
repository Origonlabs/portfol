'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Search, PenTool, Code, TestTube2, Rocket } from 'lucide-react';
import AnimatedText from '../ui/AnimatedText';

const processSteps = [
  {
    step: '01',
    title: 'Alinear',
    description: 'Talleres de visión, métricas de éxito y requisitos de gobernanza documentados en el playbook.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Arquitectar',
    description: 'Definición de arquitectura componible, reglas edge, flujos de datos y guardrails de observabilidad.',
    icon: PenTool,
  },
  {
    step: '03',
    title: 'Prototipar',
    description: 'Previas casi productivas en máximo dos semanas para evaluar interacciones reales.',
    icon: Code,
  },
  {
    step: '04',
    title: 'Robustecer',
    description: 'Barridos de carga, accesibilidad, seguridad y performance; presupuestos fijados antes del lanzamiento.',
    icon: TestTube2,
  },
  {
    step: '05',
    title: 'Lanzar y Aprender',
    description: 'Despliegue multirregión, dashboards instrumentados e iteración con experimentos y feedback cualitativo.',
    icon: Rocket,
  },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.process-step', {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="process" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <AnimatedText
            el="h2"
            text="Cómo Trabajo"
            className="font-headline text-3xl md:text-4xl font-bold mb-16 tracking-tight text-center"
        />
        <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((item) => (
              <div key={item.step} className="process-step vercel-panel text-left group p-6 transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center border border-border group-hover:bg-background">
                    <item.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                   <span className="font-mono text-2xl font-bold text-muted-foreground">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
