
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;

  if (apiKey === undefined || model === undefined) {
    throw new Error("Missing Gemini API configuration in .env");
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: model,
    contents: "Explain what an AI agent is in three simple sentences.",
  });

  console.log("Gemini:", response.text);
}

main().catch(console.error);
