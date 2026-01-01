
export type AiProvider = 'openai' | 'google' | 'anthropic' | 'azure' | 'cohere' | 'huggingface' | 'custom';

export interface AiModelConfiguration {
  provider: AiProvider;
  modelName: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  topK?: number;
  frequencyPenalty?: number;
  presencePenalty?: number;
  stopSequences?: string[];
  apiBaseUrl?: string;
  embeddingModel?: string;
  modelSpecificParams: Record<string, any>;
}

export interface SafetyGuidelines {
  contentModerationEnabled: boolean;
  moderationThresholds: {
    sexual?: number;
    hate?: number;
    harassment?: number;
    selfHarm?: number;
    violence?: number;
  };
  redactSensitiveInfo: boolean;
  customBlocklist: string[];
  aiResponsibilityStatement: string;
  biasDetectionEnabled: boolean;
}

export type VectorDBType = 'pinecone' | 'weaviate' | 'chroma' | 'qdrant' | 'faiss' | 'milvus' | 'custom';
export type RAGStrategy = 'simple' | 'hierarchical' | 'multi-query' | 'step-back' | 'fusion';
export type DataSourceType = 's3' | 'gcs' | 'azure_blob' | 'confluence' | 'sharepoint' | 'database' | 'api' | 'web_crawl' | 'local_upload';

export interface DocumentSource {
  id: string;
  name: string;
  type: DataSourceType;
  bucketName?: string;
  pathPrefix?: string;
}

export interface RetrievalAugmentedGenerationConfig {
  enabled: boolean;
  vectorDbType: VectorDBType;
  collectionName: string;
  embeddingModel: string;
  chunkSize: number;
  chunkOverlap: number;
  topK: number;
  similarityMetric: 'cosine' | 'dot_product' | 'euclidean';
  ragStrategy: RAGStrategy;
  documentSources: DocumentSource[];
  maxContextTokens: number;
}

export type ToolType = 'api' | 'function' | 'database' | 'code_interpreter' | 'image_generator' | 'tts' | 'stt' | 'webhook';
export interface AiTool {
  id: string;
  name: string;
  description: string;
  type: ToolType;
  schema: string;
  isActive: boolean;
}

export interface ToolOrchestrationConfig {
  enabled: boolean;
  tools: AiTool[];
  executionStrategy: 'auto' | 'confirm' | 'planner';
  maxToolCallsPerTurn: number;
  toolCallTimeoutSeconds: number;
  failureHandling: 'retry' | 'fallback_to_llm' | 'error';
}

export interface AdvancedSystemPrompt {
  id: string;
  name: string;
  version: string;
  persona: string;
  description: string;
  keywords: string[];
  rules: string[];
  outputFormat: 'markdown' | 'json' | 'text';
  outputSchema?: string;
  exampleIO: { input: string; output: string }[];
  modelConfig: AiModelConfiguration;
  safetySettings: SafetyGuidelines;
  contextRetrieval: RetrievalAugmentedGenerationConfig;
  toolUseConfig: ToolOrchestrationConfig;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: string;
  tokens?: number;
  cost?: number;
}
