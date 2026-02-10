const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.getAIResponse = async (question) => {
  if (typeof question !== "string" || !question.trim()) {
    throw new Error("Invalid AI input");
  }

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "user",
        content: question,
      },
    ],
    max_tokens: 10,
    temperature: 0,
  });

  const answer = response.choices[0].message.content;

  // Enforce ONE-WORD response (exam-safe)
  return answer
    .trim()
    .split(/\s+/)[0]
    .replace(/[^\w]/g, "");
};
