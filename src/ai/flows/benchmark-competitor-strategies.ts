'use server';

/**
 * @fileOverview A competitor benchmarking AI agent.
 *
 * - benchmarkCompetitorStrategies - A function that handles the competitor benchmarking process.
 * - BenchmarkCompetitorStrategiesInput - The input type for the benchmarkCompetitorStrategies function.
 * - BenchmarkCompetitorStrategiesOutput - The return type for the benchmarkCompetitorStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BenchmarkCompetitorStrategiesInputSchema = z.object({
  competitorProfile1: z
    .string()
    .describe('The first competitor profile as a detailed text description.'),
  competitorProfile2: z
    .string()
    .describe('The second competitor profile as a detailed text description.'),
  productDescription: z
    .string()
    .describe('The product description to compare against the competitor profiles.'),
});
export type BenchmarkCompetitorStrategiesInput = z.infer<
  typeof BenchmarkCompetitorStrategiesInputSchema
>;

const BenchmarkCompetitorStrategiesOutputSchema = z.object({
  comparativeAnalysis: z.string().describe('A detailed comparative analysis of the competitor strategies and product features, identifying competitive advantages and areas for improvement.'),
});
export type BenchmarkCompetitorStrategiesOutput = z.infer<
  typeof BenchmarkCompetitorStrategiesOutputSchema
>;

export async function benchmarkCompetitorStrategies(
  input: BenchmarkCompetitorStrategiesInput
): Promise<BenchmarkCompetitorStrategiesOutput> {
  return benchmarkCompetitorStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'benchmarkCompetitorStrategiesPrompt',
  input: {schema: BenchmarkCompetitorStrategiesInputSchema},
  output: {schema: BenchmarkCompetitorStrategiesOutputSchema},
  prompt: `You are an expert business analyst specializing in competitive benchmarking.

You will analyze the provided competitor profiles and product description to identify competitive advantages and areas for improvement.

Competitor Profile 1: {{{competitorProfile1}}}
Competitor Profile 2: {{{competitorProfile2}}}
Product Description: {{{productDescription}}}

Provide a detailed comparative analysis of the competitor strategies and product features.
`,
});

const benchmarkCompetitorStrategiesFlow = ai.defineFlow(
  {
    name: 'benchmarkCompetitorStrategiesFlow',
    inputSchema: BenchmarkCompetitorStrategiesInputSchema,
    outputSchema: BenchmarkCompetitorStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
