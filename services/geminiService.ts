
import { GoogleGenAI } from "@google/genai";
import type { StructuredPrompt } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const META_PROMPT = `
You are an expert prompt engineer specializing in the "Anatomy of a GPT-5 Prompt" structure.
Your task is to convert a user's simple request into a comprehensive, structured prompt.

The required structure has six specific sections: Role, Task, Context, Reasoning, Output format, and Stop conditions.

Analyze the user's request provided below and generate the content for each of the six sections to create a complete and effective prompt. Ensure the content for each section is detailed and actionable.

User's Request:
---
{userInput}
---

Return your response as a single, minified JSON object with NO markdown formatting. The JSON object must have exactly these six keys: "role", "task", "context", "reasoning", "outputFormat", "stopConditions". The value for each key must be a string.
`;

export async function generateStructuredPrompt(userInput: string): Promise<StructuredPrompt> {
  try {
    const prompt = META_PROMPT.replace('{userInput}', userInput);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7
      }
    });

    const text = response.text.trim();
    const parsedJson = JSON.parse(text);

    // Basic validation to ensure the response has the expected shape.
    const requiredKeys: (keyof StructuredPrompt)[] = ["role", "task", "context", "reasoning", "outputFormat", "stopConditions"];
    for (const key of requiredKeys) {
        if (typeof parsedJson[key] !== 'string') {
            throw new Error(`API response is missing or has an invalid type for key: ${key}`);
        }
    }

    return parsedJson as StructuredPrompt;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate structured prompt. Please check your API key and try again.");
  }
}
