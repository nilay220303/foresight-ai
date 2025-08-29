'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting market trends based on input data.
 *
 * It takes market data as input and uses an LLM to forecast potential shifts and trends.
 * The flow returns a prediction of market trends.
 *
 * @fileOverview A market trend prediction AI agent.
 *
 * - predictMarketTrends - A function that handles the market trend prediction process.
 * - PredictMarketTrendsInput - The input type for the predictMarketTrends function.
 * - PredictMarketTrendsOutput - The return type for the predictMarketTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const PredictMarketTrendsInputSchema = z.object({
  marketData: z
    .string()
    .describe(
      'Market data to analyze, such as sales figures, customer reviews, and competitor information.'
    ),
});
export type PredictMarketTrendsInput = z.infer<typeof PredictMarketTrendsInputSchema>;

const PredictMarketTrendsOutputSchema = z.object({
  trendPrediction: z
    .string()
    .describe('A prediction of market trends based on the input data.'),
  confidenceLevel: z
    .number()
    .describe('A confidence level (0-1) indicating the certainty of the prediction.'),
  recommendations: z
    .string()
    .describe('Recommendations for adjusting business strategy based on the predicted trends.'),
});
export type PredictMarketTrendsOutput = z.infer<typeof PredictMarketTrendsOutputSchema>;

export async function predictMarketTrends(input: PredictMarketTrendsInput): Promise<PredictMarketTrendsOutput> {
  return predictMarketTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMarketTrendsPrompt',
  input: {schema: PredictMarketTrendsInputSchema},
  output: {schema: PredictMarketTrendsOutputSchema},
  prompt: `You are an expert market analyst. Analyze the provided market data to predict future trends, estimate the confidence level of your predictions, and suggest strategic recommendations.

Market Data: {{{marketData}}}

Respond in the following format:
Trend Prediction: [Your prediction of market trends]
Confidence Level: [A number between 0 and 1 indicating your confidence in the prediction]
Recommendations: [Specific, actionable recommendations based on the predicted trends]`,
});

const predictMarketTrendsFlow = ai.defineFlow(
  {
    name: 'predictMarketTrendsFlow',
    inputSchema: PredictMarketTrendsInputSchema,
    outputSchema: PredictMarketTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
