import { GoogleGenAI } from "@google/genai";
import { ColorData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getCulturalAnalysis = async (color: ColorData): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable.";
  }

  try {
    const prompt = `
      You are an expert Digital Humanities researcher specializing in Dunhuang Art and Chinese Mineral Pigments.
      Please provide a concise, academic yet accessible analysis (approx 100-150 words) of the color "${color.name}" (Hex: ${color.hex}).
      
      Focus on:
      1. Its source material (mineral/plant, e.g., Cinnabar, Malachite).
      2. Its typical usage in Dunhuang murals (e.g., robes, halos, landscapes).
      3. A brief cultural symbolism.
      
      Tone: Elegant, academic, evocative.
      Format: Plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Analysis unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to retrieve cultural analysis at this moment.";
  }
};
