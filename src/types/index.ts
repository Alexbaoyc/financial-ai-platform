// Type definitions for Financial AI Platform

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  systemPrompt: string;
  capabilities: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  agentId?: string;
  timestamp: number;
  isLoading?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  activeAgents: string[];
  createdAt: number;
  updatedAt: number;
}

export interface AgentResponse {
  agentId: string;
  content: string;
  timestamp: number;
  success: boolean;
  error?: string;
}

export interface ComparisonResult {
  question: string;
  responses: AgentResponse[];
  consensus?: string;
  disagreements?: string[];
}

export interface ApiConfig {
  apiKey: string;
  groupId: string;
  baseUrl: string;
}

export type ViewMode = 'chat' | 'comparison' | 'history';

export interface AppState {
  // View state
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Agents
  availableAgents: Agent[];
  activeAgents: string[];
  toggleAgent: (agentId: string) => void;
  setActiveAgents: (agentIds: string[]) => void;

  // Chat
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updates: Partial<Message>) => void;
  clearMessages: () => void;

  // Sessions
  sessions: ChatSession[];
  currentSession: ChatSession | null;
  createSession: (title?: string) => void;
  selectSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => void;

  // API
  apiConfig: ApiConfig;
  setApiConfig: (config: Partial<ApiConfig>) => void;

  // UI
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
}
