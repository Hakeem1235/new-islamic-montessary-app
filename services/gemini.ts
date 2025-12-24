
import { GoogleGenAI, Type } from "@google/genai";
import { AIResult } from "../types";

export const analyzePronunciation = async (
  audioBase64: string,
  referenceText: string,
  mimeType: string
): Promise<AIResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `You are an expert Tajweed and Arabic pronunciation teacher. 
  Analyze the provided audio against the target text: "${referenceText}".
  Evaluate for:
  1. Correct articulation points (Makharij)
  2. Vowel accuracy (Harakat)
  3. Fluency
  
  Return ONLY a valid JSON object with:
  - score: (integer 0-100)
  - feedback_en: (Detailed critique in English)
  - feedback_ur: (Same critique translated into Urdu)
  - status: ("correct" if score >= 80, else "incorrect")`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: audioBase64,
              mimeType: mimeType,
            },
          },
          { text: systemInstruction }
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            feedback_en: { type: Type.STRING },
            feedback_ur: { type: Type.STRING },
            status: { type: Type.STRING },
          },
          required: ["score", "feedback_en", "feedback_ur", "status"],
        }
      },
    });

    const resultText = response.text || '{}';
    return JSON.parse(resultText) as AIResult;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return {
      score: 0,
      feedback_en: "Failed to analyze audio. Please try again.",
      feedback_ur: "آڈیو کا تجزیہ کرنے میں ناکامی۔ دوبارہ کوشش کریں۔",
      status: "incorrect"
    };
  }
};
