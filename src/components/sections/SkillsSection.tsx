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
            text="My Tech Stack"
            className="font-headline text-3xl md:text-4xl font-bold mb-12 tracking-tight text-center"
        />
        <div className="skills-grid grid grid-cols-2 md:grid-cols-4 gap-8">
          {skillCategories.map((category) => (
            <div key={category.name} className="skill-category">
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
