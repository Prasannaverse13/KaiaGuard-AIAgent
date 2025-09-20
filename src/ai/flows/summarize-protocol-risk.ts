'use server';
/**
 * @fileOverview Summarizes the risk assessment of a DeFi protocol.
 *
 * - summarizeProtocolRisk - A function that summarizes the risk assessment of a DeFi protocol.
 * - SummarizeProtocolRiskInput - The input type for the summarizeProtocolRisk function.
 * - SummarizeProtocolRiskOutput - The return type for the summarizeProtocolRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProtocolRiskInputSchema = z.object({
  protocolName: z.string().describe('The name of the DeFi protocol.'),
  smartContractAudits: z.string().describe('Information about smart contract audits.'),
  tvl: z.string().describe('The total value locked in the protocol.'),
  liquidity: z.string().describe('The liquidity of the protocol.'),
  historicalPerformance: z.string().describe('The historical performance of the protocol.'),
  sentimentAnalysis: z.string().describe('The sentiment analysis of the protocol.'),
});
export type SummarizeProtocolRiskInput = z.infer<typeof SummarizeProtocolRiskInputSchema>;

const SummarizeProtocolRiskOutputSchema = z.object({
  riskSummary: z.string().describe('A summary of the risk assessment for the DeFi protocol.'),
});
export type SummarizeProtocolRiskOutput = z.infer<typeof SummarizeProtocolRiskOutputSchema>;

export async function summarizeProtocolRisk(input: SummarizeProtocolRiskInput): Promise<SummarizeProtocolRiskOutput> {
  return summarizeProtocolRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeProtocolRiskPrompt',
  input: {schema: SummarizeProtocolRiskInputSchema},
  output: {schema: SummarizeProtocolRiskOutputSchema},
  prompt: `You are a DeFi risk assessment expert. Please provide a concise risk summary for the following protocol, considering the provided factors:\n\nProtocol Name: {{{protocolName}}}\nSmart Contract Audits: {{{smartContractAudits}}}\nTVL: {{{tvl}}}\nLiquidity: {{{liquidity}}}\nHistorical Performance: {{{historicalPerformance}}}\nSentiment Analysis: {{{sentimentAnalysis}}}\n\nRisk Summary: `,
});

const summarizeProtocolRiskFlow = ai.defineFlow(
  {
    name: 'summarizeProtocolRiskFlow',
    inputSchema: SummarizeProtocolRiskInputSchema,
    outputSchema: SummarizeProtocolRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
