require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());

app.use(express.json());

const client = new OpenAI({

  baseURL: "https://openrouter.ai/api/v1",

  apiKey: process.env.OPENROUTER_API_KEY,

});

app.post("/ask", async (req, res) => {

  try {

    console.log("Request received");

    const { prompt } = req.body;

    if (!prompt) {

      return res.status(400).json({
        error: "No prompt",
      });

    }

    const completion =
      await client.chat.completions.create({

        model: "openai/gpt-oss-20b:free",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

      });

    const answer =
      completion.choices?.[0]?.message?.content;

    console.log("AI RESPONSE:", answer);

    res.json({
      answer: answer || "No response",
    });

  } catch (err) {

    console.log("SERVER ERROR:");
    console.log(err);

    res.status(500).json({
      error: "Server error",
    });

  }

});

app.listen(3000, "0.0.0.0", () => {

  console.log(
    "Backend running on http://127.0.0.1:3000"
  );

});