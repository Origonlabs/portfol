'use client';
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { gsap, useGSAP } from '@/lib/gsap';

import { submitContactForm, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import AnimatedText from '../ui/AnimatedText';

const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  email: z.string().email('Ingresa un correo válido.'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres.'),
});

type ContactFormData = z.infer<typeof contactSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending ? 'Enviando...' : 'Enviar briefing'}
      <Send className="ml-2 h-4 w-4" />
    </Button>
  );
}

const ContactSection = () => {
  const { toast } = useToast();
  const containerRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const initialState: FormState = {
    message: '',
    success: false,
  };
  const [state, formAction] = useActionState(submitContactForm, initialState);

  const {
    register,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Éxito',
          description: state.message,
        });
        reset();
      } else {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast, reset]);
  
  useGSAP(() => {
    gsap.from(containerRef.current, {
        opacity: 0,
        y: 50,
        scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
        }
    });
  }, { scope: containerRef });

  return (
    <section id="contact" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedText
            el="h2"
            text="Inicia un programa con Agrufino"
            className="font-headline text-3xl md:text-4xl font-bold mb-4 tracking-tight"
          />
          <p className="text-lg text-muted-foreground mb-12">
            Este canal está reservado para alianzas corporativas con Opendex.
            Si lideras una organización y quieres explorar un partnership estratégico, comparte el contexto y te contactaré.
          </p>
        </div>

        <form ref={formRef} action={formAction} className="max-w-xl mx-auto space-y-4">
          <div className="contact-form-field">
            <Input
              {...register('name')}
              placeholder="Tu nombre"
              className="h-12 text-base bg-secondary border-border"
              aria-invalid={!!errors.name || !!state.errors?.name}
            />
            {(errors.name || state.errors?.name) && (
              <p className="text-destructive text-sm mt-2">{errors.name?.message || state.errors?.name?.[0]}</p>
            )}
          </div>
          <div className="contact-form-field">
            <Input
              {...register('email')}
              type="email"
              placeholder="Tu correo"
              className="h-12 text-base bg-secondary border-border"
              aria-invalid={!!errors.email || !!state.errors?.email}
            />
            {(errors.email || state.errors?.email) && (
              <p className="text-destructive text-sm mt-2">{errors.email?.message || state.errors?.email?.[0]}</p>
            )}
          </div>
          <div className="contact-form-field">
            <Textarea
              {...register('message')}
              placeholder="Tu mensaje"
              rows={6}
              className="text-base bg-secondary border-border"
              aria-invalid={!!errors.message || !!state.errors?.message}
            />
            {(errors.message || state.errors?.message) && (
              <p className="text-destructive text-sm mt-2">{errors.message?.message || state.errors?.message?.[0]}</p>
            )}
          </div>
          <div className="text-center contact-form-field pt-4">
            <SubmitButton />
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
