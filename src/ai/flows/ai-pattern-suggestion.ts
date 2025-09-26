'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting Mehndi patterns based on user preferences.
 *
 * It includes:
 * - `suggestMehndiPatterns`:  A function to suggest Mehndi patterns based on user's browsing history and saved collections.
 * - `AIPatternSuggestionInput`: The input type for the suggestMehndiPatterns function, including browsed patterns and saved patterns.
 * - `AIPatternSuggestionOutput`: The output type for the suggestMehndiPatterns function, which is a list of suggested Mehndi patterns.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPatternSuggestionInputSchema = z.object({
  browsedPatterns: z
    .array(z.string())
    .describe('An array of Mehndi pattern names that the user has browsed.'),
  savedPatterns: z
    .array(z.string())
    .describe('An array of Mehndi pattern names that the user has saved.'),
});

export type AIPatternSuggestionInput = z.infer<
  typeof AIPatternSuggestionInputSchema
>;

const AIPatternSuggestionOutputSchema = z.object({
  suggestedPatterns: z
    .array(z.string())
    .describe('An array of suggested Mehndi pattern names.'),
});

export type AIPatternSuggestionOutput = z.infer<
  typeof AIPatternSuggestionOutputSchema
>;

export async function suggestMehndiPatterns(
  input: AIPatternSuggestionInput
): Promise<AIPatternSuggestionOutput> {
  return aiPatternSuggestionFlow(input);
}

const aiPatternSuggestionPrompt = ai.definePrompt({
  name: 'aiPatternSuggestionPrompt',
  input: {schema: AIPatternSuggestionInputSchema},
  output: {schema: AIPatternSuggestionOutputSchema},
  prompt: `You are an AI assistant specializing in suggesting Mehndi patterns to users.

Based on the user's browsing history and saved patterns, suggest new patterns that they might be interested in. The suggested patterns should be diverse and cater to the user's taste.

Browsed Patterns: {{#each browsedPatterns}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Saved Patterns: {{#each savedPatterns}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Suggest patterns similar to these, suggest at least three patterns, and return them as a JSON array of strings. Make sure the patterns actually exist. Prioritize patterns that combine elements from both browsed and saved patterns.
`,
});

const aiPatternSuggestionFlow = ai.defineFlow(
  {
    name: 'aiPatternSuggestionFlow',
    inputSchema: AIPatternSuggestionInputSchema,
    outputSchema: AIPatternSuggestionOutputSchema,
  },
  async input => {
    const {output} = await aiPatternSuggestionPrompt(input);
    return output!;
  }
);
