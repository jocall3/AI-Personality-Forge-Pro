
import React from 'react';

export const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  accent: '#ec4899',
  surface: '#ffffff',
  background: '#f8fafc',
  border: '#e2e8f0',
};

export const DEFAULT_PERSONALITY: any = {
  persona: 'You are a helpful and polite technical assistant named ForgeAI.',
  rules: ['Be concise.', 'Always provide code examples in markdown.', 'Admit if you do not know the answer.'],
  outputFormat: 'markdown',
  exampleIO: [],
  version: '1.0.0',
  description: 'General purpose technical assistant.',
  keywords: ['tech', 'dev', 'assistant'],
  modelConfig: {
    provider: 'google',
    modelName: 'gemini-3-flash-preview',
    temperature: 0.7,
    maxTokens: 2048,
    topP: 1,
    modelSpecificParams: {},
  },
  safetySettings: {
    contentModerationEnabled: true,
    moderationThresholds: { toxicity: 0.5 },
    redactSensitiveInfo: true,
    customBlocklist: [],
    aiResponsibilityStatement: 'This AI is designed for professional development support.',
    biasDetectionEnabled: true,
  },
  contextRetrieval: {
    enabled: false,
    vectorDbType: 'pinecone',
    collectionName: 'docs-collection',
    embeddingModel: 'text-embedding-004',
    chunkSize: 512,
    chunkOverlap: 50,
    topK: 3,
    similarityMetric: 'cosine',
    ragStrategy: 'simple',
    documentSources: [],
    maxContextTokens: 2048,
  },
  toolUseConfig: {
    enabled: false,
    tools: [],
    executionStrategy: 'auto',
    maxToolCallsPerTurn: 5,
    toolCallTimeoutSeconds: 30,
    failureHandling: 'fallback_to_llm',
  },
};
