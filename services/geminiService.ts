import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ArtifactType } from "../types";

// Ensure API Key exists
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-dev' });

const PROMPT_PRODUCT_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    productName: { type: Type.STRING, description: "A catchy, commercial name for this prompt-product" },
    version: { type: Type.STRING, description: "Semantic versioning (e.g., v3.2)" },
    elevatorPitch: { type: Type.STRING, description: "Why this prompt is valuable" },
    optimizedPrompt: { type: Type.STRING, description: "The highly engineered prompt itself" },
    pricingModel: { type: Type.STRING, description: "How to charge for this (e.g., per token, flat license)" },
    tags: { type: Type.ARRAY, items: { type: Type.STRING } },
    cognitiveSavings: { type: Type.NUMBER, description: "Estimated hours saved by using this" }
  },
  required: ["productName", "version", "optimizedPrompt", "pricingModel", "cognitiveSavings"]
};

const INSPIRATION_SEED_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    conceptName: { type: Type.STRING },
    userStories: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of 3-5 user stories derived from the input"
    },
    marketAnalysis: { type: Type.STRING, description: "Brief competitive landscape" },
    mvpFeatures: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Core features for MVP"
    },
    philosophicalAngle: { type: Type.STRING, description: "The deeper 'why' of this product" },
    tags: { type: Type.ARRAY, items: { type: Type.STRING } },
    cognitiveSavings: { type: Type.NUMBER }
  },
  required: ["conceptName", "userStories", "mvpFeatures", "philosophicalAngle", "cognitiveSavings"]
};

export const transmuteInput = async (input: string, mode: ArtifactType): Promise<any> => {
  if (!apiKey) return null;

  const modelId = "gemini-2.5-flash"; // Using Flash for speed/structure
  
  let systemInstruction = "";
  let schema: Schema = { type: Type.OBJECT, properties: {} }; // Default

  if (mode === ArtifactType.PROMPT_PRODUCT) {
    systemInstruction = `
      You are the "Forge Master" of PromptForge. 
      Your goal is to turn vague user requests into high-value, sellable "Prompt Products".
      Treat the prompt not as text, but as a software asset with versioning and pricing.
      Be creative, commercial, and precise.
    `;
    schema = PROMPT_PRODUCT_SCHEMA;
  } else {
    systemInstruction = `
      You are the "Idea Alchemist" of PromptForge.
      Your goal is to take a fragmented observation or complaint and grow it into a product strategy.
      Apply "Value Alchemy" to turn lead (complaints) into gold (features).
      Include a "Philosophical Angle" that relates the idea to human behavior.
    `;
    schema = INSPIRATION_SEED_SCHEMA;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: [
        { role: 'user', parts: [{ text: input }] }
      ],
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7, // Balance creativity and structure
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Forge");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Transmutation failed:", error);
    throw error;
  }
};

export const generateManifesto = async (): Promise<string> => {
    if (!apiKey) return "API Key Missing.";
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ role: 'user', parts: [{ text: "Write a self-referential manifesto for a software called 'PromptForge'. The software believes prompts are the new code and that it is a 'Cognitive Exoskeleton'. It should explain why 'Prompt as Product' is the future. Keep it under 200 words, abstract but powerful." }] }],
        });
        return response.text || "Manifesto generation failed.";
    } catch (e) {
        return "The Forge is silent.";
    }
}
