
import Groq from "groq-sdk";

let groqClient;

export const getGroqAI = () => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing from backend .env");
  }

  if (!groqClient) {
    groqClient = new Groq({
      apiKey,
    });
  }

  return groqClient;
};
