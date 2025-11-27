'use client';
import { useRef } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedText from '../ui/AnimatedText';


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
    gsap.from('.testimonial-card', {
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
        <AnimatedText
            el="h2"
            text="What My Clients Say"
            className="font-headline text-3xl md:text-4xl font-bold mb-12 tracking-tight text-center"
        />
        <Carousel
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="w-full max-w-4xl mx-auto testimonial-card"
          opts={{ loop: true }}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="bg-transparent border-0 shadow-none">
                    <div className="p-8 md:p-12 text-center">
                      <p className="text-xl md:text-2xl font-medium text-foreground">
                        "{testimonial.quote}"
                      </p>
                      <div className="mt-8 flex items-center justify-center gap-4">
                        {testimonial.image && (
                          <Image
                            src={testimonial.image.imageUrl}
                            alt={testimonial.name}
                            width={40}
                            height={40}
                            className="rounded-full"
                            data-ai-hint={testimonial.image.imageHint}
                          />
                        )}
                        <div>
                          <h4 className="font-semibold text-base text-foreground">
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
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
