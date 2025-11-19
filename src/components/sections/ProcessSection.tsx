'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Search, PenTool, Code, TestTube2, Rocket } from 'lucide-react';

const processSteps = [
  {
    step: '01',
    title: 'Research & Discovery',
    description: 'We start by understanding your vision, goals, and target audience to lay a solid foundation for the project.',
    icon: Search,
  },
  {
    step: '02',
    title: 'UX/UI Design',
    description: 'I design intuitive and visually stunning interfaces, focusing on user experience and creating a seamless digital journey.',
    icon: PenTool,
  },
  {
    step: '03',
    title: 'Development',
    description: 'Using modern technologies, I write clean, efficient, and scalable code to bring the designs to life.',
    icon: Code,
  },
  {
    step: '04',
    title: 'Testing & QA',
    description: 'Rigorous testing is conducted across devices and browsers to ensure a bug-free, high-performance final product.',
    icon: TestTube2,
  },
  {
    step: '05',
    title: 'Deployment & Launch',
    description: 'I handle the deployment process, ensuring a smooth launch and providing support for a successful release.',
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
    <section id="process" ref={containerRef} className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl font-bold mb-16 text-center">
          My Work Process
        </h2>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/20 -translate-y-1/2"></div>
          <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((item) => (
              <div key={item.step} className="process-step text-center group">
                <div className="relative inline-flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-background flex items-center justify-center border-4 border-primary/20 group-hover:border-primary transition-colors duration-300 transform group-hover:scale-110">
                    <item.icon className="h-10 w-10 text-primary" />
                  </div>
                  <span className="absolute -top-3 -right-3 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold font-headline">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold mt-6 mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
