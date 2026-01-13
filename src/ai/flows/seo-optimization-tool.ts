'use server';

/**
 * @fileOverview An SEO optimization AI agent that analyzes restaurant content and provides SEO suggestions.
 *
 * - optimizeSEO - A function that handles the SEO optimization process.
 * - OptimizeSEOInput - The input type for the optimizeSEO function.
 * - OptimizeSEOOutput - The return type for the optimizeSEO function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeSEOInputSchema = z.object({
  restaurantName: z.string().describe('The name of the restaurant.'),
  restaurantDescription: z.string().describe('A description of the restaurant.'),
  menuItems: z.array(
    z.object({
      name: z.string().describe('The name of the menu item.'),
      description: z.string().describe('A description of the menu item.'),
    })
  ).describe('A list of menu items with their names and descriptions.'),
  targetKeywords: z.array(z.string()).optional().describe('Optional list of target keywords to consider.')
});
export type OptimizeSEOInput = z.infer<typeof OptimizeSEOInputSchema>;

const OptimizeSEOOutputSchema = z.object({
  metaTitle: z.string().describe('Suggestion for the meta title of the website.'),
  metaDescription: z.string().describe('Suggestion for the meta description of the website.'),
  suggestedKeywords: z.array(z.string()).describe('A list of keywords suggested for SEO optimization.'),
});
export type OptimizeSEOOutput = z.infer<typeof OptimizeSEOOutputSchema>;

export async function optimizeSEO(input: OptimizeSEOInput): Promise<OptimizeSEOOutput> {
  return optimizeSEOFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeSEOPrompt',
  input: {schema: OptimizeSEOInputSchema},
  output: {schema: OptimizeSEOOutputSchema},
  prompt: `You are an SEO expert specializing in optimizing restaurant websites.

  Analyze the following information about the restaurant and its menu to provide SEO suggestions.

  Restaurant Name: {{{restaurantName}}}
  Restaurant Description: {{{restaurantDescription}}}

  Menu Items:
  {{#each menuItems}}
  - Name: {{{name}}}, Description: {{{description}}}
  {{/each}}

  {% if targetKeywords %}
  Target Keywords: {{{targetKeywords}}}
  {% endif %}

  Based on this information, provide suggestions for:
  - Meta Title (concise, relevant to search queries)
  - Meta Description (compelling, includes keywords, advertises restaurant)
  - Suggested Keywords (relevant to the restaurant and its cuisine)

  Ensure that your suggestions are optimized for search engines and will attract potential customers.

  Output in the following format:
  Meta Title: [Suggested meta title]
  Meta Description: [Suggested meta description]
  Suggested Keywords: [Comma-separated list of keywords]`,  
});

const optimizeSEOFlow = ai.defineFlow(
  {
    name: 'optimizeSEOFlow',
    inputSchema: OptimizeSEOInputSchema,
    outputSchema: OptimizeSEOOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
