'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

interface AnimatedTextProps {
  text: string;
  el?: keyof React.JSX.IntrinsicElements;
  className?: string;
  stagger?: number;
  y?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  el: Wrapper = 'p',
  className,
  stagger = 0.05,
  y = 10,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (containerRef.current) {
        gsap.from(containerRef.current.children, {
          y: y,
          opacity: 0,
          stagger: stagger,
          ease: 'power2.out',
          duration: 0.8,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <Wrapper ref={containerRef} className={className}>
      {text.split(' ').map((word, index) => (
        <span key={index} className="inline-block overflow-hidden">
          <span className="inline-block translate-y-full">
            {word}&nbsp;
          </span>
        </span>
      ))}
    </Wrapper>
  );
};

export default AnimatedText;
