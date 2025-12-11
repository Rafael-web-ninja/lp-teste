import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (history: string[], message: string): Promise<string> => {
  try {
    // const formattedHistory = history.map(h => ({
    //   role: 'user', // Simplified for this demo, ideally strict mapping
    //   parts: [{ text: h }]
    // }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        {
          role: 'user',
          parts: [{ text: `Você é um agente de suporte da LP Ninja (uma plataforma de IA para suporte ao cliente).
          Responda em Português do Brasil. Seja útil, amigável e conciso.
          O usuário disse: ${message}` }]
        }
      ],
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Desculpe, não consegui processar sua solicitação no momento.";
  } catch (error) {
    console.error("Erro ao comunicar com Gemini:", error);
    return "Estou tendo problemas técnicos. Tente novamente mais tarde.";
  }
};