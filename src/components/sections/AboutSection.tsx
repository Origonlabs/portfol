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
  const imageRef = useRef<HTMLDivElement>(null);
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile-photo');

  useGSAP(
    () => {
      gsap.to(imageRef.current, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.timeline-item', {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20 items-start">
          <div className="md:col-span-1 h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-lg shadow-xl">
            {profileImage && (
              <div ref={imageRef} className="relative h-[120%] w-full">
                 <Image
                  src={profileImage.imageUrl}
                  alt={profileImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={profileImage.imageHint}
                />
              </div>
            )}
          </div>
          <div className="md:col-span-2">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">
              About Me
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <AnimatedText text="With a foundation in design and a passion for technology, I build digital products that are not only functional but also beautiful and intuitive. My journey in web development is driven by a constant curiosity and a desire to solve real-world problems." />
              <AnimatedText text="I thrive in collaborative environments, working alongside designers, product managers, and other engineers to bring ideas to life. From pixel-perfect UIs to robust backend integrations, I am dedicated to delivering excellence in every line of code." />
            </div>

            <div className="mt-12">
              <h3 className="font-headline text-3xl font-bold mb-8">
                My Journey
              </h3>
              <div className="timeline relative border-l-2 border-primary/20 space-y-12 pl-8">
                {experience.map((item, index) => (
                  <div key={index} className="timeline-item relative">
                    <div className="absolute -left-[42px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-secondary"></div>
                    <p className="text-sm font-semibold text-primary">{item.year}</p>
                    <h4 className="text-xl font-bold mt-1">{item.role}</h4>
                    <p className="font-medium text-muted-foreground">{item.company}</p>
                    <p className="mt-2 text-muted-foreground">{item.description}</p>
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
