// MiniMax API Service
import { Agent, AgentResponse, ComparisonResult } from '../types';

const API_BASE_URL = 'https://api.minimax.chat';

interface MiniMaxMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionRequest {
  model: string;
  messages: MiniMaxMessage[];
  temperature?: number;
  max_tokens?: number;
}

interface MiniMaxResponse {
  id: string;
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class MiniMaxApiService {
  private apiKey: string;
  private groupId: string;

  constructor(apiKey: string, groupId: string) {
    this.apiKey = apiKey;
    this.groupId = groupId;
  }

  async chat(
    agent: Agent,
    userMessage: string,
    conversationHistory: MiniMaxMessage[] = []
  ): Promise<AgentResponse> {
    const startTime = Date.now();

    try {
      const messages: MiniMaxMessage[] = [
        { role: 'system', content: agent.systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage },
      ];

      const request: ChatCompletionRequest = {
        model: 'abab6.5s-chat',
        messages,
        temperature: 0.7,
        max_tokens: 2048,
      };

      const response = await fetch(
        `${API_BASE_URL}/v1/text/chatcompletion_pro?GroupId=${this.groupId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`,
          },
          body: JSON.stringify(request),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.base_resp?.status_msg || `API请求失败: ${response.status}`
        );
      }

      const data: MiniMaxResponse = await response.json();
      const content = data.choices?.[0]?.message?.content || '';

      return {
        agentId: agent.id,
        content,
        timestamp: Date.now(),
        success: true,
      };
    } catch (error) {
      return {
        agentId: agent.id,
        content: '',
        timestamp: Date.now(),
        success: false,
        error: error instanceof Error ? error.message : '未知错误',
      };
    }
  }

  async multiAgentAnalysis(
    agents: Agent[],
    userMessage: string,
    conversationHistory: MiniMaxMessage[] = []
  ): Promise<ComparisonResult> {
    const responses = await Promise.all(
      agents.map((agent) => this.chat(agent, userMessage, conversationHistory))
    );

    const consensus = this.generateConsensus(responses);
    const disagreements = this.findDisagreements(responses);

    return {
      question: userMessage,
      responses,
      consensus,
      disagreements,
    };
  }

  private generateConsensus(responses: AgentResponse[]): string {
    const successfulResponses = responses.filter((r) => r.success);
    if (successfulResponses.length === 0) return '所有Agent均未能提供有效分析';
    if (successfulResponses.length === 1) return successfulResponses[0].content;

    // Simple consensus: combine key points
    return `【综合分析】\n\n基于${successfulResponses.length}位金融专家的分析，核心观点汇总：\n\n${successfulResponses
      .map((r, i) => `• ${r.content.substring(0, 200)}...`)
      .join('\n\n')}`;
  }

  private findDisagreements(responses: AgentResponse[]): string[] {
    const disagreements: string[] = [];
    const contents = responses.filter((r) => r.success).map((r) => r.content);

    // Simple disagreement detection (keyword-based)
    const bullishKeywords = ['看涨', '买入', '做多', '利好', '上涨'];
    const bearishKeywords = ['看跌', '卖出', '做空', '利空', '下跌'];

    contents.forEach((content) => {
      const isBullish = bullishKeywords.some((k) => content.includes(k));
      const isBearish = bearishKeywords.some((k) => content.includes(k));
      if (isBullish && isBearish) {
        disagreements.push('部分Agent对短期走势存在分歧');
      }
    });

    return [...new Set(disagreements)];
  }
}

// Singleton instance
let apiServiceInstance: MiniMaxApiService | null = null;

export const initializeApiService = (apiKey: string, groupId: string): MiniMaxApiService => {
  apiServiceInstance = new MiniMaxApiService(apiKey, groupId);
  return apiServiceInstance;
};

export const getApiService = (): MiniMaxApiService | null => apiServiceInstance;
