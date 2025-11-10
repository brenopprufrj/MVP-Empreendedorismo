'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest daily meals based on user-defined nutritional goals.
 *
 * - suggestMeals - A function that suggests meals based on nutritional goals.
 * - SuggestMealsInput - The input type for the suggestMeals function.
 * - SuggestMealsOutput - The return type for the suggestMeals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMealsInputSchema = z.object({
  goal: z
    .string()
    .describe("The user's nutritional goal (e.g., 'lose weight', 'gain muscle', 'maintain weight')."),
  caloriesTarget: z
    .number()
    .describe('The target number of calories the user aims to consume daily.'),
  inventory: z
    .array(z.string())
    .describe('A list of food items currently available in the user inventory.'),
});
export type SuggestMealsInput = z.infer<typeof SuggestMealsInputSchema>;

const MealSchema = z.object({
  name: z.string().describe('The name of the meal.'),
  ingredients: z.array(z.string()).describe('A list of ingredients in the meal.'),
  calories: z.number().describe('The number of calories in the meal.'),
  protein: z.number().describe('The amount of protein in grams.'),
  carbs: z.number().describe('The amount of carbohydrates in grams.'),
  fat: z.number().describe('The amount of fat in grams.'),
});

const SuggestMealsOutputSchema = z.object({
  suggestedMeals: z
    .array(MealSchema)
    .describe('A list of suggested meals for the day, based on the user goal and available ingredients.'),
});
export type SuggestMealsOutput = z.infer<typeof SuggestMealsOutputSchema>;

export async function suggestMeals(input: SuggestMealsInput): Promise<SuggestMealsOutput> {
  return suggestMealsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMealsPrompt',
  input: {schema: SuggestMealsInputSchema},
  output: {schema: SuggestMealsOutputSchema},
  prompt: `You are a nutrition expert. The user has the following nutritional goal: {{{goal}}}. The target daily calories is {{{caloriesTarget}}}. These are the items in the user's inventory: {{{inventory}}}. Suggest a list of meals for the day that aligns with the user's goal, calorie target, and uses the available inventory. Return the name of the meal, the ingredients, and nutritional information. Always use all the ingredients available.

Example output:
{
  "suggestedMeals": [
    {
      "name": "Banana Oatmeal",
      "ingredients": ["banana", "oatmeal", "milk"],
      "calories": 300,
      "protein": 15,
      "carbs": 50,
      "fat": 5
    },
{
      "name": "Egg with Milk",
      "ingredients": ["egg", "milk"],
      "calories": 150,
      "protein": 10,
      "carbs": 5,
      "fat": 10
    }
  ]
}
`,
});

const suggestMealsFlow = ai.defineFlow(
  {
    name: 'suggestMealsFlow',
    inputSchema: SuggestMealsInputSchema,
    outputSchema: SuggestMealsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
