'use server';

/**
 * @fileOverview A campaign performance analysis AI agent.
 *
 * - analyzeCampaignPerformance - A function that handles the campaign performance analysis process.
 * - AnalyzeCampaignPerformanceInput - The input type for the analyzeCampaignPerformance function.
 * - AnalyzeCampaignPerformanceOutput - The return type for the analyzeCampaignPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCampaignPerformanceInputSchema = z.object({
  campaignData: z
    .string()
    .describe(
      'Campaign performance data from Firebase Analytics. This should include metrics like clicks, cost, and conversions, in JSON format.'
    ),
});
export type AnalyzeCampaignPerformanceInput = z.infer<
  typeof AnalyzeCampaignPerformanceInputSchema
>;

const AnalyzeCampaignPerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the campaign performance.'),
  keyTrends: z
    .string()
    .describe('Key trends identified in the campaign data.'),
  anomalies: z.string().describe('Anomalies detected in the campaign data.'),
  actionableInsights: z
    .string()
    .describe('Actionable insights for optimizing the campaigns.'),
});
export type AnalyzeCampaignPerformanceOutput = z.infer<
  typeof AnalyzeCampaignPerformanceOutputSchema
>;

export async function analyzeCampaignPerformance(
  input: AnalyzeCampaignPerformanceInput
): Promise<AnalyzeCampaignPerformanceOutput> {
  return analyzeCampaignPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCampaignPerformancePrompt',
  input: {schema: AnalyzeCampaignPerformanceInputSchema},
  output: {schema: AnalyzeCampaignPerformanceOutputSchema},
  prompt: `You are a marketing expert analyzing campaign performance data to identify trends, anomalies, and actionable insights.

  Analyze the following campaign data:
  {{campaignData}}

  Provide a concise summary of the campaign performance, highlight key trends, detect any anomalies, and suggest actionable insights for optimizing the campaigns to improve ROAS.
  Follow the schema descriptions when populating the output fields.
  `,
});

const analyzeCampaignPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeCampaignPerformanceFlow',
    inputSchema: AnalyzeCampaignPerformanceInputSchema,
    outputSchema: AnalyzeCampaignPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
