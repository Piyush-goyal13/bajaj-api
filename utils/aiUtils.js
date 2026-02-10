const axios = require("axios");

exports.getAIResponse = async (question) => {
  if (typeof question !== "string" || !question.trim()) {
    throw new Error("Invalid AI input");
  }

  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent",
    {
      contents: [
        {
          parts: [{ text: question }]
        }
      ]
    },
    {
      params: {
        key: process.env.GEMINI_API_KEY
      }
    }
  );

  const answer =
    response.data.candidates[0].content.parts[0].text;

  return answer
    .trim()
    .split(/\s+/)[0]
    .replace(/[^\w]/g, "");
};
