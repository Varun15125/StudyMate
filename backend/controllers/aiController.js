
import { getGroqAI } from "../config/groq.js";

export const askGemini = async (req, res) => {
  try {
    const { question } = req.body;

    // Validate question
    if (
      !question ||
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question.",
      });
    }

    if (question.length > 5000) {
      return res.status(400).json({
        success: false,
        message: "Question cannot exceed 5000 characters.",
      });
    }

    const groq = getGroqAI();

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are StudyMate AI, a friendly and knowledgeable study tutor. Explain concepts clearly, provide examples, use simple language, and help students understand topics step by step.",
        },
        {
          role: "user",
          content: question.trim(),
        },
      ],
      temperature: 0.7,
      max_completion_tokens: 1500,
    });

    const answer =
      completion.choices[0]?.message?.content;

    if (!answer) {
      throw new Error("Groq returned an empty response.");
    }

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("Groq AI Error:", error.message);

    const status = error.status;

    if (status === 401) {
      return res.status(401).json({
        success: false,
        message: "Invalid Groq API key.",
      });
    }

    if (status === 429) {
      return res.status(429).json({
        success: false,
        message: "AI request limit reached. Please try again later.",
      });
    }

    if (status === 503) {
      return res.status(503).json({
        success: false,
        message: "AI service is temporarily unavailable.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to generate an AI response. Please try again.",
    });
  }
};
