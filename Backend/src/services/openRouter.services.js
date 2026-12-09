import axios from "axios";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";

export const askAi = async (messages) => {
  try {
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      throw new Error("Messages array is empty.");
    }

    const response = await axios.post(
      OPENROUTER_URL,
      { model: MODEL, messages, temperature: 0.6 },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const content = response?.data?.choices?.[0]?.message?.content;

    if (!content || !content.trim()) {
      throw new Error("AI returned empty response.");
    }

    return content;
  } catch (error) {
    console.error(
      "OpenRouter Error:",
      error.response?.data || error.message
    );
    throw new Error("OpenRouter API Error");
  }
};

export const parseJsonFromText = (text) => {
  if (!text || typeof text !== "string") {
    throw new Error("Empty AI response.");
  }

  const cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.search(/[[{]/);
  const end = Math.max(cleaned.lastIndexOf("}"), cleaned.lastIndexOf("]"));

  if (start === -1 || end === -1 || end < start) {
    throw new Error("No JSON object found in AI response.");
  }

  return JSON.parse(cleaned.slice(start, end + 1));
};

export const askAiJson = async (messages) => {
  const raw = await askAi(messages);
  return parseJsonFromText(raw);
};
