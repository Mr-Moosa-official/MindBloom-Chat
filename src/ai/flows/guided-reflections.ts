'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating guided reflection prompts based on user mood and entries.
 *
 * It includes:
 * - `generateReflectionPrompt` function: The main function to generate reflection prompts.
 * - `ReflectionPromptInput`: The input type for the generateReflectionPrompt function.
 * - `ReflectionPromptOutput`: The output type for the generateReflectionPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReflectionPromptInputSchema = z.object({
  mood: z
    .string()
    .describe('The current mood of the user (e.g., happy, sad, anxious).'),
  entry: z
    .string()
    .describe('The user\u2019s journal entry or a brief description of their thoughts and feelings.'),
});
export type ReflectionPromptInput = z.infer<typeof ReflectionPromptInputSchema>;

const ReflectionPromptOutputSchema = z.object({
  prompt: z
    .string()
    .describe('An AI-generated guided reflection prompt tailored to the user\u2019s mood and entry.'),
});
export type ReflectionPromptOutput = z.infer<typeof ReflectionPromptOutputSchema>;

export async function generateReflectionPrompt(
  input: ReflectionPromptInput
): Promise<ReflectionPromptOutput> {
  return guidedReflectionFlow(input);
}

const reflectionPrompt = ai.definePrompt({
  name: 'reflectionPrompt',
  input: {schema: ReflectionPromptInputSchema},
  output: {schema: ReflectionPromptOutputSchema},
  prompt: `Based on the user's current mood of {{mood}} and their recent journal entry: {{entry}}, generate a thoughtful and insightful guided reflection prompt to encourage them to explore their thoughts and feelings further.`,
});

const guidedReflectionFlow = ai.defineFlow(
  {
    name: 'guidedReflectionFlow',
    inputSchema: ReflectionPromptInputSchema,
    outputSchema: ReflectionPromptOutputSchema,
  },
  async input => {
    const {output} = await reflectionPrompt(input);
    return output!;
  }
);
