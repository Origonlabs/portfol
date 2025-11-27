'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/gsap';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedText from '@/components/ui/AnimatedText';

const experience = [
  {
    year: '2021 - Present',
    role: 'Senior Frontend Developer',
    company: 'Opendex Cloud Platform',
    description: 'Actualmente trabajo en proyectos para Opendex Cloud Platform, liderando el desarrollo de aplicaciones web escalables y centradas en la experiencia del usuario.',
  },
  {
    year: '2019 - 2021',
    role: 'Frontend Developer',
    company: 'Creative Solutions',
    description: 'Developed and maintained client websites, translating complex design mockups into pixel-perfect, responsive user interfaces.',
  },
  {
    year: '2017 - 2019',
    role: 'Junior Web Developer',
    company: 'Tech Starters',
    description: 'Began my professional journey, learning the fundamentals of web development and contributing to various internal and client projects.',
  },
];

const AboutSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile-photo');

  useGSAP(
    () => {
        gsap.from(containerRef.current, {
            opacity: 0,
            y: 50,
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
            }
        });
    },
    { scope: containerRef }
  );

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-12 lg:gap-20 items-start">
          <div className="md:col-span-2">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6 tracking-tight">
              About Me
            </h2>
            <div className="space-y-4 text-base text-muted-foreground">
              <p>With a foundation in design and a passion for technology, I build digital products that are not only functional but also beautiful and intuitive. My journey in web development is driven by a constant curiosity and a desire to solve real-world problems.</p>
              <p>I thrive in collaborative environments, working alongside designers, product managers, and other engineers to bring ideas to life. From pixel-perfect UIs to robust backend integrations, I am dedicated to delivering excellence in every line of code.</p>
            </div>
          </div>
          <div className="md:col-span-3">
             <div className="mt-2">
              <h3 className="font-headline text-xl font-bold mb-6">
                My Journey
              </h3>
              <div className="timeline space-y-8">
                {experience.map((item, index) => (
                  <div key={index} className="timeline-item grid grid-cols-4 gap-4">
                    <div className="col-span-1">
                        <p className="text-sm font-medium text-muted-foreground">{item.year}</p>
                    </div>
                    <div className="col-span-3">
                        <h4 className="text-lg font-semibold text-foreground">{item.role}</h4>
                        <p className="font-medium text-muted-foreground">{item.company}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
