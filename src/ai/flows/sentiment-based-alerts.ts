'use server';

/**
 * @fileOverview An AI agent that monitors social media and news for negative sentiment shifts related to DeFi protocols and triggers alerts.
 *
 * - checkSentimentAndAlert - A function that checks the sentiment and triggers an alert if a significant negative shift is detected.
 * - CheckSentimentAndAlertInput - The input type for the checkSentimentAndAlert function.
 * - CheckSentimentAndAlertOutput - The return type for the checkSentimentAndAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckSentimentAndAlertInputSchema = z.object({
  protocolName: z.string().describe('The name of the DeFi protocol to monitor.'),
  currentSentimentScore: z
    .number()
    .describe('The current sentiment score for the protocol.'),
});
export type CheckSentimentAndAlertInput = z.infer<
  typeof CheckSentimentAndAlertInputSchema
>;

const CheckSentimentAndAlertOutputSchema = z.object({
  alertTriggered: z
    .boolean()
    .describe(
      'Whether an alert was triggered due to a significant negative sentiment shift.'
    ),
  newSentimentScore: z
    .number()
    .describe('The updated sentiment score for the protocol.'),
  alertMessage: z.string().optional().describe('The message to send with alert'),
});
export type CheckSentimentAndAlertOutput = z.infer<
  typeof CheckSentimentAndAlertOutputSchema
>;

export async function checkSentimentAndAlert(
  input: CheckSentimentAndAlertInput
): Promise<CheckSentimentAndAlertOutput> {
  return checkSentimentAndAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkSentimentAndAlertPrompt',
  input: {schema: CheckSentimentAndAlertInputSchema},
  output: {schema: CheckSentimentAndAlertOutputSchema},
  prompt: `You are a DeFi sentiment analysis agent monitoring social media and news for significant negative sentiment shifts related to the protocol: {{protocolName}}. The current sentiment score is: {{currentSentimentScore}}.\n\nYou will analyze recent social media posts, news articles, and forum discussions to determine if there is a significant negative change in sentiment.\n\nIf the sentiment has shifted negatively by more than 0.5 compared to the current sentiment score, trigger an alert and provide a message explaining the reason for the alert and include the sentiment score. If not, return that no alert was triggered and return the new sentiment score.\n\nConsider factors such as: Rumors of exploits, warnings from security firms, negative comments from influential users, sudden drops in TVL or liquidity, news about regulatory concerns.\n\nOutput in JSON format. Here are some examples:\n{
  "alertTriggered": true,
  "newSentimentScore": 0.2,
  "alertMessage": "ALERT: Negative sentiment shift detected due to rumors of an exploit. Sentiment score dropped to 0.2."
}\n\n{
  "alertTriggered": false,
  "newSentimentScore": 0.8,
  "alertMessage": null
}`,
});

const checkSentimentAndAlertFlow = ai.defineFlow(
  {
    name: 'checkSentimentAndAlertFlow',
    inputSchema: CheckSentimentAndAlertInputSchema,
    outputSchema: CheckSentimentAndAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
