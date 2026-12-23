import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from environment variables");
}

export const ai = new GoogleGenAI({ apiKey });

const modelName = process.env.GEMINI_MODEL;

if (!modelName) {
  throw new Error("GEMINI_MODEL is missing from environment variables");
}

export const model: string = modelName;