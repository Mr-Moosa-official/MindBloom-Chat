'use server';

import { generateReflectionPrompt } from '@/ai/flows/guided-reflections';
import { z } from 'zod';

const ReflectionSchema = z.object({
  mood: z.string().min(1, 'Mood is required.'),
  entry: z.string().min(10, 'Entry must be at least 10 characters long.'),
});

type State = {
  prompt?: string;
  error?: string;
};

export async function generatePrompt(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = ReflectionSchema.safeParse({
    mood: formData.get('mood'),
    entry: formData.get('entry'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.entry?.[0] || validatedFields.error.flatten().fieldErrors.mood?.[0] || 'Invalid input.'
    };
  }

  try {
    const result = await generateReflectionPrompt(validatedFields.data);
    return { prompt: result.prompt };
  } catch (error) {
    console.error('Error generating reflection prompt:', error);
    return { error: 'Failed to generate prompt. Please try again.' };
  }
}
