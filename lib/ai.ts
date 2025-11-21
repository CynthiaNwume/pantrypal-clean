// lib/ai.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY!;
const modelName = process.env.EXPO_PUBLIC_GEMINI_MODEL_NAME!;

const client = new GoogleGenerativeAI(apiKey);

export const aiModel = client.getGenerativeModel({
  model: modelName,
});
