'use server';

/**
 * @fileOverview A capstone project succession suggestion AI agent.
 *
 * - suggestCapstoneSuccession - A function that suggests potential successors for a capstone project.
 * - SuggestCapstoneSuccessionInput - The input type for the suggestCapstoneSuccession function.
 * - SuggestCapstoneSuccessionOutput - The return type for the suggestCapstoneSuccession function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCapstoneSuccessionInputSchema = z.object({
  projectDetails: z
    .string()
    .describe('Detailed information about the capstone project.'),
});
export type SuggestCapstoneSuccessionInput = z.infer<
  typeof SuggestCapstoneSuccessionInputSchema
>;

const SuggestCapstoneSuccessionOutputSchema = z.object({
  suggestedSuccessors: z
    .string()
    .describe(
      'A list of suggested successors for the capstone project, based on the project details.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested successors, based on the project details.'
    ),
});
export type SuggestCapstoneSuccessionOutput = z.infer<
  typeof SuggestCapstoneSuccessionOutputSchema
>;

export async function suggestCapstoneSuccession(
  input: SuggestCapstoneSuccessionInput
): Promise<SuggestCapstoneSuccessionOutput> {
  return suggestCapstoneSuccessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCapstoneSuccessionPrompt',
  input: {schema: SuggestCapstoneSuccessionInputSchema},
  output: {schema: SuggestCapstoneSuccessionOutputSchema},
  prompt: `You are an AI assistant designed to suggest potential successors for capstone projects.

  Based on the following project details, suggest potential successors and provide reasoning for your suggestions:

  Project Details: {{{projectDetails}}}
  `,
});

const suggestCapstoneSuccessionFlow = ai.defineFlow(
  {
    name: 'suggestCapstoneSuccessionFlow',
    inputSchema: SuggestCapstoneSuccessionInputSchema,
    outputSchema: SuggestCapstoneSuccessionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
