'use server';

/**
 * @fileOverview An AI agent for analyzing consumer sentiment from social media data.
 *
 * - analyzeConsumerSentiment - A function that handles the consumer sentiment analysis process.
 * - AnalyzeConsumerSentimentInput - The input type for the analyzeConsumerSentiment function.
 * - AnalyzeConsumerSentimentOutput - The return type for the analyzeConsumerSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeConsumerSentimentInputSchema = z.object({
  socialMediaData: z
    .string()
    .describe(
      'A collection of social media posts, reviews, or other text-based customer feedback.'
    ),
});
export type AnalyzeConsumerSentimentInput = z.infer<
  typeof AnalyzeConsumerSentimentInputSchema
>;

const AnalyzeConsumerSentimentOutputSchema = z.object({
  sentimentSummary: z
    .string()
    .describe('A summary of the overall sentiment expressed in the data.'),
  emergingTrends: z
    .string()
    .describe('A description of the emerging trends identified in the data.'),
  positiveKeywords: z
    .string()
    .describe('A comma-separated list of keywords associated with positive sentiment.'),
  negativeKeywords: z
    .string()
    .describe('A comma-separated list of keywords associated with negative sentiment.'),
});
export type AnalyzeConsumerSentimentOutput = z.infer<
  typeof AnalyzeConsumerSentimentOutputSchema
>;

export async function analyzeConsumerSentiment(
  input: AnalyzeConsumerSentimentInput
): Promise<AnalyzeConsumerSentimentOutput> {
  return analyzeConsumerSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeConsumerSentimentPrompt',
  input: {schema: AnalyzeConsumerSentimentInputSchema},
  output: {schema: AnalyzeConsumerSentimentOutputSchema},
  prompt: `You are an expert marketing analyst specializing in consumer sentiment analysis.

You will analyze the provided social media and review data to determine the overall sentiment, identify emerging trends, and extract relevant keywords.

Present your findings in a clear and concise manner, suitable for inclusion in a marketing report.

Social Media Data:
\`\`\`
{{{socialMediaData}}}
\`\`\`
`,
});

const analyzeConsumerSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeConsumerSentimentFlow',
    inputSchema: AnalyzeConsumerSentimentInputSchema,
    outputSchema: AnalyzeConsumerSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
