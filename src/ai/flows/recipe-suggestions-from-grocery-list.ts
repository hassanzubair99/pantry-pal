'use server';

/**
 * @fileOverview Generates recipe suggestions based on a list of grocery items.
 *
 * - suggestRecipes - A function that takes a list of grocery items and returns recipe suggestions.
 * - RecipeSuggestionsInput - The input type for the suggestRecipes function.
 * - RecipeSuggestionsOutput - The return type for the suggestRecipes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeSuggestionsInputSchema = z.object({
  groceryList: z
    .array(z.string())
    .describe('A list of grocery items that the user has in their list.'),
});
export type RecipeSuggestionsInput = z.infer<typeof RecipeSuggestionsInputSchema>;

const RecipeSuggestionsOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('A list of 2-3 simple recipe suggestions based on the grocery list.'),
});
export type RecipeSuggestionsOutput = z.infer<typeof RecipeSuggestionsOutputSchema>;

export async function suggestRecipes(input: RecipeSuggestionsInput): Promise<RecipeSuggestionsOutput> {
  return suggestRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeSuggestionsPrompt',
  input: {schema: RecipeSuggestionsInputSchema},
  output: {schema: RecipeSuggestionsOutputSchema},
  prompt: `You are a helpful recipe assistant. Given the following list of grocery items, suggest 2-3 simple recipes that can be made using those items.

Grocery List:
{{#each groceryList}}- {{this}}\n{{/each}}`,
});

const suggestRecipesFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFlow',
    inputSchema: RecipeSuggestionsInputSchema,
    outputSchema: RecipeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
