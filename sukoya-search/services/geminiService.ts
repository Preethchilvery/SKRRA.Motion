import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePoeticInsight = async (topic: string): Promise<string> => {
  if (!apiKey) {
    return "The answer lies just beyond the known.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
      model,
      contents: `Write a very short, abstract, poetic, and mysterious single sentence about ${topic}. Lowercase only, no punctuation at the end. Maximum 10 words.`,
      config: {
        temperature: 1.2,
      }
    });

    return response.text?.trim() || "finding truth in the static";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "silence speaks louder than data";
  }
};