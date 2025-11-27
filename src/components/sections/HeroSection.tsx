'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from(
        '.hero-title .char',
        {
          yPercent: 120,
          stagger: 0.02,
          duration: 1,
          ease: 'power4.out',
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
    },
    { scope: containerRef }
  );

  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };
  
  const handleScrollTo = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    gsap.to(window, { duration: 1.5, scrollTo: selector, ease: 'power3.inOut' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex items-center justify-center min-h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center">
        <h1 className="hero-title font-headline text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter !leading-tight">
          <span className="block overflow-hidden">{splitText('Crafting Digital')}</span>
          <span className="block overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">{splitText('Experiences')}</span>
        </h1>
        <p className="hero-subtitle mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          A passionate developer transforming complex problems into elegant,
          performant, and intuitive web solutions.
        </p>
        <div className="hero-buttons mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#projects" onClick={e => handleScrollTo(e, '#projects')}>
              View My Work
            </a>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href="#about" onClick={e => handleScrollTo(e, '#about')}>
              More About Me <ArrowDown className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
