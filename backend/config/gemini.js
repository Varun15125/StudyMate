
import { GoogleGenAI } from "@google/genai";

let geminiClient;

export const getGeminiAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from backend .env");
  }

  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        retryOptions: {
          attempts: 2,
          initialDelay: 1,
          maxDelay: 2,
        },
      },
    });
  }

  return geminiClient;
};
