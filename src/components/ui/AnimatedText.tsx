'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

interface AnimatedTextProps {
  text: string;
  el?: keyof React.JSX.IntrinsicElements;
  className?: string;
  stagger?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  el: Wrapper = 'p',
  className,
  stagger = 0.01,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (containerRef.current) {
        gsap.from(containerRef.current.querySelectorAll('.char'), {
          yPercent: 120,
          stagger: stagger,
          ease: 'power3.out',
          duration: 1,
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

  const words = text.split(' ').map((word, wordIndex, wordsArray) => (
    <span key={wordIndex} className="word inline-block mr-[0.25em]">
      {word.split('').map((char, charIndex) => (
        <span key={charIndex} className="char-container inline-block overflow-hidden">
          <span className="char inline-block">{char}</span>
        </span>
      ))}
    </span>
  ));

  return (
    <Wrapper ref={containerRef} className={className}>
      {words}
    </Wrapper>
  );
};

export default AnimatedText;
