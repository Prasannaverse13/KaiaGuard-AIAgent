'use server'

import { checkSentimentAndAlert, CheckSentimentAndAlertOutput } from '@/ai/flows/sentiment-based-alerts'
import { assessProtocolDetails as assessProtocolDetailsFlow, AssessProtocolDetailsOutput } from '@/ai/flows/assess-protocol-details';
import { protocols } from '@/lib/data'
import { sdk } from '@/lib/minidapp-sdk';


/**
 * Simulates sending a push notification via the LINE Messaging API.
 * In a real-world scenario, this would involve a secure, backend-to-backend API call.
 * @param userId - The LINE user ID to send the message to.
 * @param message - The message to send.
 */
async function sendLinePushNotification(userId: string, message: string) {
  console.log(`--- SIMULATING LINE PUSH NOTIFICATION ---`);
  console.log(`To: ${userId}`);
  console.log(`Message: ${message}`);
  // In a real implementation, you would use the LINE Messaging API here.
  // Example:
  //
  // const lineClient = new line.Client({ channelAccessToken: 'YOUR_CHANNEL_ACCESS_TOKEN' });
  // await lineClient.pushMessage(userId, {
  //   type: 'text',
  //   text: message,
  // });
  
  // For the hackathon, we can use the MiniDapp SDK if it provides a method to get user info.
  const profile = await sdk.getProfile();
  if (profile) {
     console.log(`Notification would be sent to user: ${profile.displayName}`);
  }
   console.log(`-----------------------------------------`);

  // This is a placeholder and does not actually send a message.
  return { success: true };
}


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
    
    // If the AI triggers an alert, simulate sending a push notification.
    if (result.alertTriggered && result.alertMessage) {
        // In a real app, you would get the user's LINE ID after they log in.
        const mockUserId = 'U1234567890abcdef1234567890abcdef';
        await sendLinePushNotification(mockUserId, result.alertMessage);
    }
    
    // Note: In a real app, you'd want to persist the `newSentimentScore`
    // back to your database for the next check.
    
    return result;

  } catch (e) {
    console.error(e)
    return { error: 'Failed to check for alerts.' }
  }
}
