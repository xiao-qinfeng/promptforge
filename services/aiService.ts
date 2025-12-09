import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ArtifactType, AIConfig, Language } from "../types";

// Schema Definitions
const PROMPT_PRODUCT_SCHEMA_OBJ = {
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

const INSPIRATION_SEED_SCHEMA_OBJ = {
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

// Helper to extract JSON from markdown code blocks if the model outputs them
const extractJson = (text: string): any => {
  try {
    // Try direct parse
    return JSON.parse(text);
  } catch (e) {
    // Try extracting from markdown ```json ... ```
    const match = text.match(/```json([\s\S]*?)```/);
    if (match && match[1]) {
      return JSON.parse(match[1]);
    }
    // Try extracting from any ``` ... ```
    const matchGeneric = text.match(/```([\s\S]*?)```/);
    if (matchGeneric && matchGeneric[1]) {
      return JSON.parse(matchGeneric[1]);
    }
    throw new Error("Could not parse JSON from response");
  }
};

export const transmuteInput = async (
  input: string, 
  mode: ArtifactType, 
  config: AIConfig,
  lang: Language = 'en'
): Promise<any> => {
  const { provider, apiKey, baseUrl, modelName } = config;
  
  if (!apiKey) throw new Error("API Key is missing.");

  let systemInstruction = "";
  let schema: any = {};
  
  const langInstruction = lang === 'zh' 
    ? " IMPORTANT: The user's input might be mixed, but you MUST generate all content (productName, elevatorPitch, analysis, etc.) in Simplified Chinese." 
    : "";

  if (mode === ArtifactType.PROMPT_PRODUCT) {
    systemInstruction = `
      You are the "Forge Master" of PromptForge. 
      Your goal is to turn vague user requests into high-value, sellable "Prompt Products".
      Treat the prompt not as text, but as a software asset with versioning and pricing.
      Be creative, commercial, and precise.
      ${langInstruction}
    `;
    schema = PROMPT_PRODUCT_SCHEMA_OBJ;
  } else {
    systemInstruction = `
      You are the "Idea Alchemist" of PromptForge.
      Your goal is to take a fragmented observation or complaint and grow it into a product strategy.
      Apply "Value Alchemy" to turn lead (complaints) into gold (features).
      Include a "Philosophical Angle" that relates the idea to human behavior.
      ${langInstruction}
    `;
    schema = INSPIRATION_SEED_SCHEMA_OBJ;
  }

  // --- GOOGLE GEMINI NATIVE ---
  if (provider === 'gemini') {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: modelName || "gemini-2.5-flash",
      contents: [{ role: 'user', parts: [{ text: input }] }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      }
    });
    return JSON.parse(response.text || "{}");
  }

  // --- OPENAI COMPATIBLE (DeepSeek, Zhipu, etc.) ---
  if (provider === 'openai-compatible') {
    const url = baseUrl ? `${baseUrl}/chat/completions` : 'https://api.openai.com/v1/chat/completions';
    
    // Convert schema to text description for models that don't support response_format strictly
    const jsonStructure = JSON.stringify(schema, null, 2);
    const finalSystemPrompt = `${systemInstruction}\n\nCRITICAL: You MUST respond with valid JSON strictly adhering to this schema:\n${jsonStructure}\n\nDo not output markdown formatting if possible, just the JSON string.`;

    const payload = {
      model: modelName,
      messages: [
        { role: 'system', content: finalSystemPrompt },
        { role: 'user', content: input }
      ],
      temperature: 0.7,
      stream: false
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) throw new Error("No content received from API");
    return extractJson(content);
  }
};

export const generateManifesto = async (config: AIConfig, lang: Language = 'en'): Promise<string> => {
    const { provider, apiKey, baseUrl, modelName } = config;
    if (!apiKey) return lang === 'zh' ? "熔炉需要密钥。" : "API Key Missing.";

    const prompt = lang === 'zh' 
      ? "为名为'PromptForge'的软件写一份自我指涉的宣言。该软件认为提示词是新代码，并且它是'认知外骨骼'。解释为什么'提示词即产品'是未来。保持在200字以内，抽象但有力。请用中文回答。"
      : "Write a self-referential manifesto for a software called 'PromptForge'. The software believes prompts are the new code and that it is a 'Cognitive Exoskeleton'. It should explain why 'Prompt as Product' is the future. Keep it under 200 words, abstract but powerful.";

    try {
        // Simple switch for manifesto too
        if (provider === 'gemini') {
            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
                model: modelName || "gemini-2.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
            });
            return response.text || "";
        } else {
             const url = baseUrl ? `${baseUrl}/chat/completions` : 'https://api.openai.com/v1/chat/completions';
             const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
                body: JSON.stringify({
                    model: modelName,
                    messages: [{ role: 'user', content: prompt }]
                })
             });
             const data = await res.json();
             return data.choices?.[0]?.message?.content || "";
        }
    } catch (e) {
        console.error(e);
        return lang === 'zh' ? "熔炉沉默了。" : "The Forge is silent.";
    }
}
