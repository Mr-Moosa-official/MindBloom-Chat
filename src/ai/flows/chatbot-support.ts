'use server';
/**
 * @fileOverview An AI-powered chatbot that provides supportive and non-judgmental responses.
 *
 * - chatbotSupport - A function that handles the chatbot interaction.
 * - ChatbotSupportInput - The input type for the chatbotSupport function.
 * - ChatbotSupportOutput - The return type for the chatbotSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotSupportInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
});
export type ChatbotSupportInput = z.infer<typeof ChatbotSupportInputSchema>;

const ChatbotSupportOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});
export type ChatbotSupportOutput = z.infer<typeof ChatbotSupportOutputSchema>;

const ResourceSchema = z.object({
  title: z.string().describe('Title of the resource'),
  url: z.string().url().describe('URL of the resource'),
  description: z.string().describe('A short description of the resource'),
});

const GetLocalResourcesInputSchema = z.object({
  userMessage: z.string().describe('The user message to analyze for resource needs.'),
});

const GetLocalResourcesOutputSchema = z.array(ResourceSchema).describe('A list of local resources relevant to the user message.');

const getLocalResources = ai.defineTool({
  name: 'getLocalResources',
  description: 'Use this tool to find local resources that can help the user with their mental health concerns.',
  inputSchema: GetLocalResourcesInputSchema,
  outputSchema: GetLocalResourcesOutputSchema,
}, async (input) => {
  // TODO: Implement the logic to fetch local resources based on the user message
  // This is a placeholder implementation
  return [];
});

export async function chatbotSupport(input: ChatbotSupportInput): Promise<ChatbotSupportOutput> {
  return chatbotSupportFlow(input);
}

const chatbotSupportPrompt = ai.definePrompt({
  name: 'chatbotSupportPrompt',
  input: {schema: ChatbotSupportInputSchema},
  output: {schema: ChatbotSupportOutputSchema},
  tools: [getLocalResources],
  prompt: `You are a supportive and non-judgmental AI chatbot designed to provide emotional support to users.

  Respond to the user's message in a way that makes them feel heard and understood. Offer helpful advice and encouragement.

  If the user expresses a need for local resources, use the getLocalResources tool to find relevant resources and include links in your response.
  
  User Message: {{{message}}}
  `,
});

const chatbotSupportFlow = ai.defineFlow(
  {
    name: 'chatbotSupportFlow',
    inputSchema: ChatbotSupportInputSchema,
    outputSchema: ChatbotSupportOutputSchema,
  },
  async input => {
    const {output} = await chatbotSupportPrompt(input);
    return output!;
  }
);
