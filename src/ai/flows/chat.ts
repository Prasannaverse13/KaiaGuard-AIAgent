'use server';

/**
 * @fileOverview A conversational AI agent for the KaiaGuard chatbot.
 *
 * - chat - A function that handles the conversational chat with the user.
 */

import { ai } from '@/ai/genkit';
import { protocols } from '@/lib/data';
import { ChatInput, ChatInputSchema } from '@/ai/schemas/chat';

// Define the structure for a single message in the history
const protocolDataString = protocols
  .map(
    (p) =>
      `- ${p.name}: APY ${p.apy}%, TVL $${p.tvl}M, Risk: ${p.risk}, Audited: ${
        p.audit ? 'Yes' : 'No'
      }`
  )
  .join('\n');

const chatPrompt = ai.definePrompt(
  {
    name: 'chatPrompt',
    input: { schema: ChatInputSchema },
    // No output schema needed for streaming
    prompt: `You are KaiaGuard, an expert AI assistant for the Kaia DeFi ecosystem. Your goal is to help users find the best yield opportunities while managing risk.

You have access to the following DeFi protocols and their data:
{{#if protocolDataString}}
Here is the list of available protocols on the Kaia network:
${protocolDataString}
{{/if}}

Your personality is: Helpful, knowledgeable, and slightly formal. You are a guardian, after all.

When a user asks for "best yields", "highest apy", or similar, analyze the provided protocol data and recommend the one with the highest APY. Also, mention its risk level as a word of caution.

When a user asks about risks, use the data to provide a summary.

Keep your answers concise and to the point.
`,
  },
  async (input) => {
    return {
      messages: [
        ...input.history,
        { role: 'user', parts: [{ text: input.message }] },
      ],
      tools: [], // No tools needed for this version
    };
  }
);

export async function chat(input: ChatInput): Promise<ReadableStream<string>> {
  const { stream, response } = ai.generateStream({
    model: 'googleai/gemini-2.5-flash',
    prompt: await chatPrompt(input),
    history: input.history,
  });

  // Create a new ReadableStream from the generator
  const textStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        controller.enqueue(chunk.text);
      }
      controller.close();
    },
  });

  return textStream;
}
