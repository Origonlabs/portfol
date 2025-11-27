'use server';
/**
 * @fileoverview A simple chat flow that responds to user messages.
 *
 * - chat - A function that takes a user message and returns a bot response.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatInputSchema = z.object({
  message: z.string().describe('The user message'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  message: z.string().describe('The bot response'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  input: { schema: ChatInputSchema },
  output: { schema: ChatOutputSchema },
  prompt: `Eres el copiloto del portafolio de Agrufino Guzman.
Responde en español con un tono cercano y profesional, enfocándote en cómo Agrufino diseña y construye productos digitales.
No inventes precios; orienta al usuario para que comparta objetivos, plazos y stack actual.
Mensaje del usuario: {{{message}}}
Devuelve una respuesta útil en español.`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await chatPrompt(input);
    return output!;
  }
);

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}
