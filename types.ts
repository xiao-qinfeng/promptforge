export enum ArtifactType {
  PROMPT_PRODUCT = 'PROMPT_PRODUCT', // A polished prompt treated as a product
  INSPIRATION_SEED = 'INSPIRATION_SEED', // A raw idea growing into a PRD
}

export enum InspirationStage {
  NEURON_SPARK = 'Neuron Spark', // 0-20%
  USER_STORY_POOL = 'User Story Pool', // 20-50%
  COMPETITIVE_MATRIX = 'Competitive Matrix', // 50-80%
  MVP_BLUEPRINT = 'MVP Blueprint', // 100%
}

export interface CognitiveStats {
  bandwidthSaved: number; // In "Cognitive Hours"
  apiCost: number; // Simulation
  entropyLevel: number; // Chaos level of the system
}

export interface PromptProductMetadata {
  version: string;
  marketValue: number; // In "Credits"
  targetAudience: string;
  usageCount: number;
}

export interface Artifact {
  id: string;
  type: ArtifactType;
  title: string;
  originalInput: string;
  content: string; // The generated content (JSON stringified usually)
  createdAt: number;
  expiresAt: number; // For decay mechanics
  isHumanVerified: boolean; // "Human Reserve" check
  metadata?: PromptProductMetadata;
  stage?: InspirationStage;
  tags: string[];
}

export interface ForgeResponse {
  title: string;
  structuredContent: any;
  suggestedTags: string[];
  cognitiveCost: number; // How much thinking this saved
}

export type Language = 'en' | 'zh';

export type AIProviderType = 'gemini' | 'openai-compatible';

export interface AIConfig {
  provider: AIProviderType;
  apiKey: string;
  baseUrl?: string; // For OpenAI Compatible
  modelName: string;
}
