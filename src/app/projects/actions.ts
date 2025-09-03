'use server';

import { suggestCapstoneSuccession, SuggestCapstoneSuccessionOutput } from '@/ai/flows/suggest-capstone-succession';
import { z } from 'zod';

interface FormState extends Partial<SuggestCapstoneSuccessionOutput> {
    error?: string;
}

const SuggestionSchema = z.object({
  projectDetails: z.string().min(1, { message: 'Project details are required.' }),
});

export async function getSuccessionSuggestion(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = SuggestionSchema.safeParse({
    projectDetails: formData.get('projectDetails'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.projectDetails?.join(', ') ?? 'Invalid input.',
    };
  }

  try {
    const result = await suggestCapstoneSuccession({
      projectDetails: validatedFields.data.projectDetails,
    });
    return result;
  } catch (e) {
    console.error(e);
    return {
      error: 'An unexpected error occurred while generating suggestions. Please try again later.',
    };
  }
}
