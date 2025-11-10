'use server';

/**
 * @fileOverview Generates recipes based on the provided inventory of food items.
 *
 * - generateRecipesFromInventory - A function that generates recipes from an inventory.
 * - GenerateRecipesFromInventoryInput - The input type for the generateRecipesFromInventory function.
 * - GenerateRecipesFromInventoryOutput - The return type for the generateRecipesFromInventory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipesFromInventoryInputSchema = z.object({
  inventory: z
    .array(z.string())
    .describe('A list of food items currently available.'),
  numRecipes: z.number().optional().default(3).describe('The number of recipes to generate.'),
});
export type GenerateRecipesFromInventoryInput = z.infer<
  typeof GenerateRecipesFromInventoryInputSchema
>;

const RecipeSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  ingredients: z
    .array(z.string())
    .describe('A list of ingredients required for the recipe.'),
  steps: z.string().describe('Step-by-step instructions for preparing the recipe.'),
  calories: z.number().describe('The total calories in the recipe.'),
  protein: z.number().describe('The amount of protein in grams.'),
  carbs: z.number().describe('The amount of carbohydrates in grams.'),
  fat: z.number().describe('The amount of fat in grams.'),
});

const GenerateRecipesFromInventoryOutputSchema = z.object({
  recipes: z.array(RecipeSchema).describe('A list of generated recipes.'),
});
export type GenerateRecipesFromInventoryOutput = z.infer<
  typeof GenerateRecipesFromInventoryOutputSchema
>;

export async function generateRecipesFromInventory(
  input: GenerateRecipesFromInventoryInput
): Promise<GenerateRecipesFromInventoryOutput> {
  return generateRecipesFromInventoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipesFromInventoryPrompt',
  input: {schema: GenerateRecipesFromInventoryInputSchema},
  output: {schema: GenerateRecipesFromInventoryOutputSchema},
  prompt: `You are a world-class chef specializing in creating delicious and nutritious recipes based on available ingredients.

  Given the following inventory of food items, generate {{numRecipes}} recipes that utilize these ingredients.

  Inventory: {{#each inventory}}- {{this}}\n{{/each}}

  Each recipe should include:
  - A creative and appealing name
  - A list of ingredients, maximizing the use of items from the inventory
  - Clear and concise step-by-step instructions for preparation
  - Estimated nutritional information (calories, protein, carbohydrates, and fat).

  Format the output as a JSON object with a "recipes" array. Each recipe object in the array should conform to the following schema:
  ${JSON.stringify(RecipeSchema.describe('Schema for a single recipe'))}

  Prioritize recipes that are healthy, easy to prepare, and minimize food waste.
  If information about steps is not known, the tool will assume reasonable actions for a home cook.`,
});

const generateRecipesFromInventoryFlow = ai.defineFlow(
  {
    name: 'generateRecipesFromInventoryFlow',
    inputSchema: GenerateRecipesFromInventoryInputSchema,
    outputSchema: GenerateRecipesFromInventoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
