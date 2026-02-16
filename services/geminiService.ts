
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAdvisorResponse = async (history: ChatMessage[], userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(msg => ({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.text }] })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: "You are the 'History Advisor', an expert on American history, specifically the Whiskey Rebellion and George Washington's presidency. Your goal is to help elementary and middle school students understand these topics. Keep your answers engaging, educational, and historically accurate. Use clear language and occasionally use words like 'citizen', 'constitution', and 'precedent' to reinforce learning.",
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I apologize, my records are slightly dusty. Could you ask that again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The connection to the historical archives was interrupted. Please try again later.";
  }
};
