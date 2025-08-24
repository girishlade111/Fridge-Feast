'use server';
/**
 * @fileOverview Analyzes the healthiness of a recipe based on its ingredients.
 *
 * - analyzeRecipeHealth - A function that analyzes the healthiness of a recipe.
 * - AnalyzeRecipeHealthInput - The input type for the analyzeRecipeHealth function.
 * - AnalyzeRecipeHealthOutput - The return type for the analyzeRecipeHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRecipeHealthInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma separated list of ingredients in the recipe.'),
  recipeName: z.string().describe('The name of the recipe.'),
});
export type AnalyzeRecipeHealthInput = z.infer<typeof AnalyzeRecipeHealthInputSchema>;

const AnalyzeRecipeHealthOutputSchema = z.object({
  healthAnalysis: z.string().describe('An analysis of the healthiness of the recipe, including potential nutritional benefits and drawbacks.'),
  overallHealthScore: z.number().describe('A score from 1 to 10 indicating the overall healthiness of the recipe, with 10 being the healthiest.'),
});
export type AnalyzeRecipeHealthOutput = z.infer<typeof AnalyzeRecipeHealthOutputSchema>;

export async function analyzeRecipeHealth(input: AnalyzeRecipeHealthInput): Promise<AnalyzeRecipeHealthOutput> {
  return analyzeRecipeHealthFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRecipeHealthPrompt',
  input: {schema: AnalyzeRecipeHealthInputSchema},
  output: {schema: AnalyzeRecipeHealthOutputSchema},
  prompt: `You are a nutritionist tasked with analyzing the healthiness of recipes.

  Analyze the following recipe based on its ingredients and provide a health analysis.

  Recipe Name: {{{recipeName}}}
  Ingredients: {{{ingredients}}}

  Provide a comprehensive healthAnalysis, discussing the nutritional benefits and potential drawbacks of the recipe.

  Also, provide an overallHealthScore from 1 to 10, with 10 being the healthiest.
  Be conservative with the health score, erring on the side of caution.
  `,
});

const analyzeRecipeHealthFlow = ai.defineFlow(
  {
    name: 'analyzeRecipeHealthFlow',
    inputSchema: AnalyzeRecipeHealthInputSchema,
    outputSchema: AnalyzeRecipeHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
