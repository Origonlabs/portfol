'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import AnimatedText from '@/components/ui/AnimatedText';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from(
        '.hero-title .inline-block',
        {
          yPercent: 100,
          stagger: 0.05,
          duration: 1,
          ease: 'power3.out',
        },
        0
      )
        .from(
          '.hero-subtitle',
          { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' },
          0.5
        )
        .from(
          '.hero-buttons',
          { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' },
          0.7
        );
      
      // Magnetic hover effect for buttons
      const buttons = gsap.utils.toArray<HTMLElement>('.magnetic-button');
      buttons.forEach(button => {
        const move = (e: MouseEvent) => {
          const { clientX, clientY } = e;
          const { width, height, left, top } = button.getBoundingClientRect();
          const x = clientX - (left + width / 2);
          const y = clientY - (top + height / 2);
          gsap.to(button, { x: x * 0.4, y: y * 0.4, duration: 0.7, ease: 'power3.out' });
        };

        const leave = () => {
          gsap.to(button, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
        };
        
        button.addEventListener('mousemove', move);
        button.addEventListener('mouseleave', leave);

        return () => {
            button.removeEventListener('mousemove', move);
            button.removeEventListener('mouseleave', leave);
        }
      });


    },
    { scope: containerRef }
  );

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    gsap.to(window, { duration: 1.5, scrollTo: '#about', ease: 'power3.inOut' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex items-center justify-center min-h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-secondary to-background animate-gradient-pan bg-[400%_400%]" />
      
      <div className="container mx-auto px-4 text-center">
        <h1 className="hero-title font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter !leading-tight">
          <span className="inline-block">Crafting</span>{' '}
          <span className="inline-block text-primary">Digital</span>{' '}
          <span className="inline-block">Experiences</span>{' '}
          <span className="inline-block">That</span>{' '}
          <span className="inline-block">Inspire</span>
        </h1>
        <p className="hero-subtitle mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          A passionate developer transforming complex problems into elegant,
          performant, and intuitive web solutions. Welcome to my digital craft.
        </p>
        <div className="hero-buttons mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="magnetic-button">
            <a href="#projects" onClick={e => gsap.to(window, {duration: 1.5, scrollTo: '#projects', ease: 'power3.inOut'})}>
              View My Work
            </a>
          </Button>
          <Button variant="ghost" size="lg" asChild className="magnetic-button">
            <a href="#about" onClick={scrollToAbout}>
              More About Me <ArrowDown className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
