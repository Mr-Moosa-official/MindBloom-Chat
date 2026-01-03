'use server';

import { chatbotSupport } from '@/ai/flows/chatbot-support';

export async function sendMessage(message: string): Promise<string> {
  if (!message) {
    return "Please enter a message.";
  }

  try {
    const result = await chatbotSupport({ message });
    return result.response;
  } catch (error) {
    console.error("Error calling chatbotSupport flow:", error);
    return "I'm sorry, I'm having a little trouble thinking right now. Please try again in a moment.";
  }
}
