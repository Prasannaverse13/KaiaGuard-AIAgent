'use server';

/**
 * @fileOverview A conversational AI agent for the KaiaGuard chatbot.
 *
 * - chat - A function that handles the conversational chat with the user.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Define the structure for a single message in the history
const HistoryMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  parts: z.array(z.object({ text: z.string() })),
});

export const ChatInputSchema = z.object({
  history: z.array(HistoryMessageSchema),
  message: z.string().describe('The latest message from the user.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  message: z.string().describe('The response from the model.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

// Format the protocol data into a string for the prompt context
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

When a user asks for "best yields", "highest APY", or similar, analyze the provided protocol data and recommend the one with the highest APY. Also, mention its risk level as a word of caution.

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
  });

  const textStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        controller.enqueue(chunk);
      }
      controller.close();
    },
  });

  return textStream;
}
