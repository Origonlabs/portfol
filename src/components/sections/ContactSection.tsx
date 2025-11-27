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
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

type ContactFormData = z.infer<typeof contactSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (pending) {
      gsap.to(buttonRef.current, { scale: 0.95, duration: 0.2, ease: 'power2.in' });
    } else {
      gsap.to(buttonRef.current, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    }
  }, [pending]);

  return (
    <Button ref={buttonRef} type="submit" size="lg" disabled={pending}>
      {pending ? 'Sending...' : 'Send Message'}
      <Send className="ml-2 h-4 w-4" />
    </Button>
  );
}

const ContactSection = () => {
  const { toast } = useToast();
  const containerRef = useRef<HTMLElement>(null);

  const initialState: FormState = {
    message: '',
    success: false,
  };
  const [state, formAction] = useActionState(submitContactForm, initialState);

  const {
    register,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Success!',
          description: state.message,
        });
      } else {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);
  
  useGSAP(() => {
    gsap.from('.contact-form-field', {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      }
    });
  }, { scope: containerRef });

  return (
    <section id="contact" ref={containerRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedText
            el="h2"
            text="Let's Build Something Amazing Together"
            className="font-headline text-4xl md:text-5xl font-bold mb-4"
          />
          <p className="text-lg text-muted-foreground mb-12">
            Have a project in mind or just want to say hello? Drop me a line.
          </p>
        </div>

        <form action={formAction} className="max-w-xl mx-auto space-y-6">
          <div className="contact-form-field">
            <Input
              {...register('name')}
              placeholder="Your Name"
              className="h-12 text-base"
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
              placeholder="Your Email"
              className="h-12 text-base"
              aria-invalid={!!errors.email || !!state.errors?.email}
            />
            {(errors.email || state.errors?.email) && (
              <p className="text-destructive text-sm mt-2">{errors.email?.message || state.errors?.email?.[0]}</p>
            )}
          </div>
          <div className="contact-form-field">
            <Textarea
              {...register('message')}
              placeholder="Your Message"
              rows={6}
              className="text-base"
              aria-invalid={!!errors.message || !!state.errors?.message}
            />
            {(errors.message || state.errors?.message) && (
              <p className="text-destructive text-sm mt-2">{errors.message?.message || state.errors?.message?.[0]}</p>
            )}
          </div>
          <div className="text-center contact-form-field">
            <SubmitButton />
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
