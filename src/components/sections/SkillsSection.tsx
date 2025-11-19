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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


const skillCategories = [
  {
    name: 'Frontend',
    icon: Palette,
    skills: [
      { name: 'React', icon: ReactIcon },
      { name: 'Next.js', icon: NextJsIcon },
      { name: 'TypeScript', icon: TypeScriptIcon },
      { name: 'JavaScript ES6+', icon: TerminalSquare, color: "#f7df1e" },
      { name: 'HTML5 & CSS3', icon: Code, color: "#e34f26" },
      { name: 'Tailwind CSS', icon: TerminalSquare, color: "#06b6d4" },
    ],
  },
  {
    name: 'Backend',
    icon: Database,
    skills: [
      { name: 'Node.js', icon: TerminalSquare, color: "#8cc84b" },
      { name: 'Express.js', icon: TerminalSquare, color: "#ffffff" },
      { name: 'GraphQL', icon: TerminalSquare, color: "#e10098" },
      { name: 'PostgreSQL', icon: Database, color: "#336791" },
      { name: 'MongoDB', icon: Database, color: "#47a248" },
      { name: 'Prisma', icon: Database, color: "#2d3748" },
    ],
  },
  {
    name: 'Animation & Design',
    icon: Sparkles,
    skills: [
      { name: 'GSAP', icon: Sparkles, color: "#88ce02" },
      { name: 'Framer Motion', icon: Sparkles, color: "#0055ff" },
      { name: 'Three.js', icon: Sparkles, color: "#ffffff" },
      { name: 'Figma', icon: Figma, color: "#f24e1e" },
    ],
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    skills: [
      { name: 'Vercel', icon: Cloud, color: "#ffffff" },
      { name: 'Docker', icon: Cloud, color: '#2496ed'},
      { name: 'AWS', icon: Cloud, color: '#FF9900' },
      { name: 'Git & GitHub', icon: Code, color: '#f05033' },
    ],
  },
];

const SkillsSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.skill-category', {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.skill-item', {
        opacity: 0,
        scale: 0.5,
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
        <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12 text-center">
          My Tech Stack
        </h2>
        <div className="skills-grid space-y-12">
          {skillCategories.map((category) => (
            <div key={category.name} className="skill-category">
              <div className="flex items-center gap-4 mb-6">
                <category.icon className="h-8 w-8 text-primary" />
                <h3 className="font-headline text-2xl md:text-3xl font-bold">{category.name}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                <TooltipProvider>
                  {category.skills.map((skill) => (
                    <Tooltip key={skill.name}>
                      <TooltipTrigger asChild>
                        <div className="skill-item flex flex-col items-center justify-center gap-3 p-4 rounded-lg glass-card transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
                          <skill.icon className="h-10 w-10" style={{ color: skill.color || 'currentColor' }}/>
                          <p className="text-sm font-medium text-center text-muted-foreground">{skill.name}</p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{skill.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TooltipProvider>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
