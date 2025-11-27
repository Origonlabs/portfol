'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  email: z.string().email('Por favor ingresa un correo válido.'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres.'),
});

export type FormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  }
}

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'La validación falló. Revisa la información ingresada.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Here you would typically send an email, save to a database, etc.
  // For this demo, we'll just log it and simulate a success.
  console.log('Form submission received:');
  console.log(validatedFields.data);

  return {
    message: '¡Gracias! Tu mensaje fue enviado correctamente.',
    success: true,
  };
}
