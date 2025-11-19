'use client';
import { useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';

const testimonials = [
  {
    name: 'Jane Doe',
    role: 'CEO, Innovate Inc.',
    quote: 'Working with them was a game-changer. Their technical expertise and commitment to quality are second to none. Our project was delivered on time and exceeded all expectations.',
    image: PlaceHolderImages.find((p) => p.id === 'testimonial-1'),
  },
  {
    name: 'John Smith',
    role: 'Product Lead, Creative Solutions',
    quote: 'An absolute pleasure to collaborate with. They possess a rare combination of design sensibility and engineering prowess that brought our vision to life beautifully.',
    image: PlaceHolderImages.find((p) => p.id === 'testimonial-2'),
  },
  {
    name: 'Emily White',
    role: 'Project Manager, Tech Starters',
    quote: 'Incredibly professional and reliable. They have a remarkable ability to tackle complex challenges with a positive attitude and deliver outstanding results.',
    image: PlaceHolderImages.find((p) => p.id === 'testimonial-3'),
  },
];

const TestimonialsSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(containerRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });
  }, {scope: containerRef});

  return (
    <section id="testimonials" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12 text-center">
          What My Clients Say
        </h2>
        <Carousel
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="w-full max-w-4xl mx-auto"
          opts={{ loop: true }}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="glass-card overflow-hidden shadow-xl">
                    <div className="p-8 md:p-12 text-center">
                      <Quote className="h-10 w-10 text-primary mx-auto mb-6" />
                      <p className="text-lg md:text-xl font-medium text-foreground italic">
                        "{testimonial.quote}"
                      </p>
                      <div className="mt-8 flex items-center justify-center gap-4">
                        {testimonial.image && (
                          <Image
                            src={testimonial.image.imageUrl}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            className="rounded-full"
                            data-ai-hint={testimonial.image.imageHint}
                          />
                        )}
                        <div>
                          <h4 className="font-bold text-lg text-primary-foreground">
                            {testimonial.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
