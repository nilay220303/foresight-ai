'use server';

/**
 * @fileOverview An AI agent for generating executive summaries from analyzed data.
 *
 * - generateExecutiveSummary - A function that generates an executive summary.
 * - GenerateExecutiveSummaryInput - The input type for the generateExecutivesummary function.
 * - GenerateExecutiveSummaryOutput - The return type for the generateExecutiveSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExecutiveSummaryInputSchema = z.object({
  analyzedData: z
    .string()
    .describe(
      'The analyzed data to generate an executive summary from, including trends, sentiment analysis, and market forecasts.'
    ),
});
export type GenerateExecutiveSummaryInput = z.infer<
  typeof GenerateExecutiveSummaryInputSchema
>;

const GenerateExecutiveSummaryOutputSchema = z.object({
  reportTitle: z.string().describe('A suitable title for the report.'),
  executiveSummary: z
    .string()
    .describe('The generated executive summary, written in a professional and polished tone.'),
  charts: z.string().describe('A descriptive title for a chart that would visually represent a key finding.'),
  recommendations: z
    .string()
    .describe(
      'A list of 3-5 actionable recommendations based on the analyzed data. Each recommendation MUST be separated by a newline character (\n).'
    ),
});
export type GenerateExecutiveSummaryOutput = z.infer<
  typeof GenerateExecutiveSummaryOutputSchema
>;

export async function generateExecutiveSummary(
  input: GenerateExecutiveSummaryInput
): Promise<GenerateExecutiveSummaryOutput> {
  return generateExecutiveSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateExecutiveSummaryPrompt',
  input: {schema: GenerateExecutiveSummaryInputSchema},
  output: {schema: GenerateExecutiveSummaryOutputSchema},
  prompt: `You are an expert business analyst and report writer. Your task is to transform raw analyzed data into a polished and professional executive summary report.

Carefully analyze the provided data and generate the following components:

1.  **Report Title:** A concise and descriptive title for the report.
2.  **Executive Summary:** A well-written summary of the key findings and most important insights from the data. This should be suitable for a C-level audience.
3.  **Chart Description:** A title for a single, impactful chart that visualizes a key trend or data point from the analysis. For example, "Quarterly Sales Growth" or "Sentiment Analysis by Product Category".
4.  **Recommendations:** A list of 3-5 clear, actionable, and data-driven recommendations. It is crucial that you separate each recommendation ONLY with a newline character. Do not use dashes, asterisks, or any other bullet point characters.

Refine the content to be clear, concise, and impactful. The tone should be authoritative and professional.

**Analyzed Data:**
\`\`\`
{{{analyzedData}}}
\`\`\`
`,
});

const generateExecutiveSummaryFlow = ai.defineFlow(
  {
    name: 'generateExecutiveSummaryFlow',
    inputSchema: GenerateExecutiveSummaryInputSchema,
    outputSchema: GenerateExecutiveSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
