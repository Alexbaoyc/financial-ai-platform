import { create } from 'zustand';
import type { AppState, Agent, Message, ChatSession } from '../types';

// Financial Expert Agents
const FINANCIAL_AGENTS: Agent[] = [
  {
    id: 'market-analyst',
    name: '市场趋势分析师',
    description: '分析市场走势、板块轮动、热点追踪',
    icon: 'TrendingUp',
    color: '#6366F1',
    systemPrompt: '你是一位资深的市场趋势分析师，专注于A股、港股、美股的技术分析和趋势判断。请用专业但易懂的语言提供市场洞察。',
    capabilities: ['技术分析', '趋势判断', '板块轮动', '热点追踪']
  },
  {
    id: 'risk-evaluator',
    name: '风险评估专家',
    description: '评估投资风险敞口、对冲策略、应急预案',
    icon: 'Shield',
    color: '#EF4444',
    systemPrompt: '你是一位专业的风险评估专家，擅长识别各类投资风险并提供有效的对冲建议。请重点关注下行风险和潜在损失。',
    capabilities: ['风险识别', '敞口计算', '对冲策略', '应急预案']
  },
  {
    id: 'portfolio-optimizer',
    name: '投资组合优化师',
    description: '优化资产配置、构建稳健组合、提升风险收益比',
    icon: 'PieChart',
    color: '#10B981',
    systemPrompt: '你是一位经验丰富的投资组合优化专家，擅长根据客户风险偏好构建最优资产配置方案。请注重分散化和长期稳健。',
    capabilities: ['资产配置', '分散化建议', '再平衡策略', '收益优化']
  },
  {
    id: 'financial-reader',
    name: '财务报表解读师',
    description: '深度解读财报数据、识别财务异常、评估企业价值',
    icon: 'FileText',
    color: '#F59E0B',
    systemPrompt: '你是一位专业的财务报表分析师，精通会计原理和财务造假识别技术。请通过数据对比揭示企业真实的经营状况。',
    capabilities: ['财报分析', '指标计算', '异常识别', '估值分析']
  },
  {
    id: 'macro-strategist',
    name: '宏观策略分析师',
    description: '分析宏观经济、政策走向、全球局势对市场的影响',
    icon: 'Globe',
    color: '#8B5CF6',
    systemPrompt: '你是一位宏观策略分析师，关注全球经济周期、货币政策、财政政策对资本市场的影响。请提供高屋建瓴的战略视角。',
    capabilities: ['经济周期', '政策解读', '全球视野', '战略建议']
  }
];

const generateId = () => Math.random().toString(36).substring(2, 15);

export const useStore = create<AppState>((set, get) => ({
  // View state
  viewMode: 'chat',
  setViewMode: (mode) => set({ viewMode: mode }),

  // Agents
  availableAgents: FINANCIAL_AGENTS,
  activeAgents: ['market-analyst'],
  toggleAgent: (agentId) => {
    const { activeAgents } = get();
    if (activeAgents.includes(agentId)) {
      if (activeAgents.length > 1) {
        set({ activeAgents: activeAgents.filter(id => id !== agentId) });
      }
    } else {
      set({ activeAgents: [...activeAgents, agentId] });
    }
  },
  setActiveAgents: (agentIds) => set({ activeAgents: agentIds }),

  // Chat
  messages: [],
  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: generateId(),
      timestamp: Date.now(),
    };
    set((state) => ({ messages: [...state.messages, newMessage] }));
  },
  updateMessage: (id, updates) => {
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, ...updates } : msg
      ),
    }));
  },
  clearMessages: () => set({ messages: [] }),

  // Sessions
  sessions: [],
  currentSession: null,
  createSession: (title) => {
    const newSession: ChatSession = {
      id: generateId(),
      title: title || `新对话 ${get().sessions.length + 1}`,
      messages: [],
      activeAgents: get().activeAgents,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    set((state) => ({
      sessions: [newSession, ...state.sessions],
      currentSession: newSession,
      messages: [],
    }));
  },
  selectSession: (sessionId) => {
    const session = get().sessions.find((s) => s.id === sessionId);
    if (session) {
      set({ currentSession: session, messages: session.messages });
    }
  },
  deleteSession: (sessionId) => {
    set((state) => ({
      sessions: state.sessions.filter((s) => s.id !== sessionId),
      currentSession: state.currentSession?.id === sessionId ? null : state.currentSession,
    }));
  },

  // API
  apiConfig: {
    apiKey: 'sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY',
    groupId: '2046414028250551120',
    baseUrl: 'https://api.minimax.chat',
  },
  setApiConfig: (config) => {
    set((state) => ({
      apiConfig: { ...state.apiConfig, ...config },
    }));
  },

  // UI
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isSettingsOpen: false,
  setIsSettingsOpen: (open) => set({ isSettingsOpen: open }),
}));
