'use server'

import { checkSentimentAndAlert, CheckSentimentAndAlertOutput } from '@/ai/flows/sentiment-based-alerts'
import { assessProtocolDetails as assessProtocolDetailsFlow, AssessProtocolDetailsOutput } from '@/ai/flows/assess-protocol-details';
import { protocols } from '@/lib/data'

export async function assessProtocolDetails(protocolId: string): Promise<AssessProtocolDetailsOutput | { error: string }> {
  try {
    const protocol = protocols.find((p) => p.id === protocolId)
    if (!protocol) {
      return { error: 'Protocol not found.' }
    }

    const assessment = await assessProtocolDetailsFlow({
      protocolName: protocol.name,
      tvl: `$${protocol.tvl}M`,
      liquidity: `$${protocol.liquidity}M`,
      auditStatus: protocol.audit ? 'Audited' : 'Not Audited',
      decentralizationScore: protocol.decentralizationScore,
      financialStabilityScore: protocol.financialStabilityScore,
      historicalPerformance: protocol.historicalPerformance,
      currentSentimentScore: protocol.currentSentimentScore,
      flaggedKeywords: protocol.flaggedKeywords.map(k => k.keyword),
    })
    return assessment
  } catch (e) {
    console.error(e)
    return { error: 'Failed to generate detailed assessment.' }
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
