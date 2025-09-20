'use server'

import { checkSentimentAndAlert, CheckSentimentAndAlertOutput } from '@/ai/flows/sentiment-based-alerts'
import { summarizeProtocolRisk, SummarizeProtocolRiskOutput } from '@/ai/flows/summarize-protocol-risk'
import { chat as chatFlow } from '@/ai/flows/chat';
import { protocols } from '@/lib/data'
import type { ChatInput } from '@/ai/schemas/chat';

export async function getRiskSummary(protocolId: string): Promise<SummarizeProtocolRiskOutput | { error: string }> {
  try {
    const protocol = protocols.find((p) => p.id === protocolId)
    if (!protocol) {
      return { error: 'Protocol not found.' }
    }

    const summary = await summarizeProtocolRisk({
      protocolName: protocol.name,
      smartContractAudits: protocol.audit ? 'Audited by reputable firms.' : 'No recent audit reports found.',
      tvl: `$${protocol.tvl}M`,
      liquidity: `$${protocol.liquidity}M available`,
      historicalPerformance: protocol.historicalPerformance,
      sentimentAnalysis: protocol.sentimentAnalysis,
    })
    return summary
  } catch (e) {
    console.error(e)
    return { error: 'Failed to generate risk summary.' }
  }
}

export async function checkForSentimentAlerts(protocolId: string): Promise<CheckSentimentAndAlertOutput | { error: string }> {
  try {
    const protocol = protocols.find((p) => p.id === protocolId)
    if (!protocol) {
      return { error: 'Protocol not found.' }
    }

    const result = await checkSentimentAndAlert({
      protocolName: protocol.name,
      currentSentimentScore: protocol.currentSentimentScore,
    });
    
    // Note: In a real app, you'd want to persist the `newSentimentScore`
    // back to your database for the next check.
    
    return result;

  } catch (e) {
    console.error(e)
    return { error: 'Failed to check for alerts.' }
  }
}


export async function chat(input: ChatInput) {
  return chatFlow(input);
}
