'use server';
/**
 * @fileOverview An AI agent that provides a detailed, multi-faceted risk assessment for a DeFi protocol.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Define Zod Schemas for input and output
const AssessProtocolDetailsInputSchema = z.object({
  protocolName: z.string().describe('The name of the DeFi protocol.'),
  tvl: z.string().describe('The total value locked in the protocol.'),
  liquidity: z.string().describe('The available liquidity in the protocol.'),
  auditStatus: z.string().describe('The smart contract audit status (e.g., "Audited", "Not Audited").'),
  decentralizationScore: z.number().describe('A score from 1-10 indicating how decentralized the protocol is.'),
  financialStabilityScore: z.number().describe('A score from 1-10 indicating the financial stability of the protocol.'),
  historicalPerformance: z.string().describe('A summary of the protocol\'s past performance.'),
  currentSentimentScore: z.number().describe('A score from 0-1 indicating current community sentiment.'),
  flaggedKeywords: z.array(z.string()).describe('A list of keywords flagged from social media analysis.'),
});
export type AssessProtocolDetailsInput = z.infer<typeof AssessProtocolDetailsInputSchema>;

const AssessProtocolDetailsOutputSchema = z.object({
  smartContractSecurity: z.string().describe("A detailed analysis of the protocol's smart contract security, considering its audit status, complexity, and known vulnerabilities."),
  financialStability: z.string().describe("An assessment of the protocol's financial health, based on TVL, liquidity, and historical performance under market stress."),
  reputationAndSentiment: z.string().describe("An analysis of the protocol's community reputation and a summary of the sentiment based on flagged keywords."),
  overallAssessment: z.string().describe("A concluding summary of the agent's assessment, highlighting the most critical risk factors and potential strengths.")
});
export type AssessProtocolDetailsOutput = z.infer<typeof AssessProtocolDetailsOutputSchema>;


// Define the exported function that calls the flow
export async function assessProtocolDetails(input: AssessProtocolDetailsInput): Promise<AssessProtocolDetailsOutput> {
  return assessProtocolDetailsFlow(input);
}


// Define the Genkit prompt
const prompt = ai.definePrompt({
  name: 'assessProtocolDetailsPrompt',
  input: { schema: AssessProtocolDetailsInputSchema },
  output: { schema: AssessProtocolDetailsOutputSchema },
  prompt: `
    You are a world-class DeFi risk assessment agent for KaiaGuard.
    Your mission is to provide a clear, balanced, and insightful risk analysis for the user.
    Do not just repeat the input data; interpret it and provide expert-level insights.
    Be concise but comprehensive. Use a professional and slightly cautious tone.

    Analyze the following DeFi protocol: {{{protocolName}}}

    Input Data:
    - Smart Contract Audit Status: {{{auditStatus}}}
    - Total Value Locked (TVL): {{{tvl}}}
    - Liquidity: {{{liquidity}}}
    - Decentralization Score: {{{decentralizationScore}}}/10
    - Financial Stability Score: {{{financialStabilityScore}}}/10
    - Historical Performance: {{{historicalPerformance}}}
    - Current Sentiment Score: {{{currentSentimentScore}}}/1.0
    - Flagged Social Media Keywords: {{#each flaggedKeywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

    Based on this data, provide the following detailed assessments in JSON format:
  `,
});


// Define the Genkit flow
const assessProtocolDetailsFlow = ai.defineFlow(
  {
    name: 'assessProtocolDetailsFlow',
    inputSchema: AssessProtocolDetailsInputSchema,
    outputSchema: AssessProtocolDetailsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
