const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function aiReply(question) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Te egy profi ügyfélszolgálati asszisztens vagy." },
      { role: "user", content: question }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = aiReply;