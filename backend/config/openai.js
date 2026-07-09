const OpenAI = require("openai");

const getOpenAIClient = () => {
  if (!process.env.OPENROUTER_API_KEY) {
    return null;
  }

  return new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    defaultHeaders: {
      "HTTP-Referer": "http://localhost:5173",
      "X-OpenRouter-Title": "JobTrackr",
    },
  });
};

const parseJSONResponse = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    const cleaned = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  }
};

module.exports = {
  getOpenAIClient,
  parseJSONResponse,
};