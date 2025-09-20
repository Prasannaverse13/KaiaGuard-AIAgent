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
