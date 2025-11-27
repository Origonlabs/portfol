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
    name: 'Luz Andrade',
    role: 'CTO, Nova Retail',
    quote: 'Agrufino tomó una iniciativa clave y la llevó a producción en tiempo récord. Su atención al detalle y compromiso con el rendimiento elevaron el estándar del equipo.',
    image: PlaceHolderImages.find((p) => p.id === 'testimonial-1'),
  },
  {
    name: 'Camille Esposito',
    role: 'Directora de Experiencia Digital, Lumen',
    quote: 'Se integró con nuestras células, trajo sus rituales y desbloqueó la velocidad que necesitábamos, sin sacrificar accesibilidad ni gobernanza.',
    image: PlaceHolderImages.find((p) => p.id === 'testimonial-2'),
  },
  {
    name: 'Kelvin Ngo',
    role: 'VP de Producto, Afterpay',
    quote: 'Desde los diagramas hasta el pulido final, Agrufino entregó una experiencia preparada para el edge que hoy impulsa millones de checkouts.',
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
            text="Señales de Socios"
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
