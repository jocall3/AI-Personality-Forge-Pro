
import { GoogleGenAI } from "@google/genai";
import { AdvancedSystemPrompt, ChatMessage } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *streamChat(
    prompt: string,
    history: ChatMessage[],
    personality: AdvancedSystemPrompt
  ) {
    const model = personality.modelConfig.modelName || 'gemini-3-flash-preview';
    
    // Construct instructions from personality
    const systemInstruction = `
      ${personality.persona}
      
      RULES:
      ${personality.rules.map(r => `- ${r}`).join('\n')}
      
      OUTPUT FORMAT: ${personality.outputFormat}
      ${personality.outputSchema ? `SCHEMA: ${personality.outputSchema}` : ''}
    `;

    try {
      const response = await this.ai.models.generateContentStream({
        model: model,
        contents: [
          ...history.map(h => ({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: h.content }] })),
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction,
          temperature: personality.modelConfig.temperature,
          maxOutputTokens: personality.modelConfig.maxTokens,
          topP: personality.modelConfig.topP,
        },
      });

      for await (const chunk of response) {
        if (chunk.text) {
          yield chunk.text;
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
