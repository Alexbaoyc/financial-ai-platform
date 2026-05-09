import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Trash2, Settings, MessageSquare, BarChart3, History } from 'lucide-react';
import { useStore } from '../../store';
import { MiniMaxApiService } from '../../services/api';
import AgentPanel from '../AgentPanel';
import SettingsModal from '../SettingsModal';
import ChatMessage from '../ChatMessage';

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    messages,
    addMessage,
    updateMessage,
    clearMessages,
    activeAgents,
    availableAgents,
    apiConfig,
    isLoading,
    setIsLoading,
    isSettingsOpen,
    setIsSettingsOpen,
    viewMode,
    setViewMode,
    sessions,
    createSession,
    selectSession,
    deleteSession,
    currentSession,
  } = useStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    addMessage({ role: 'user', content: userMessage });

    // Create loading messages for each active agent
    const loadingMessageIds: string[] = [];
    activeAgents.forEach((agentId) => {
      const agent = availableAgents.find((a) => a.id === agentId);
      if (agent) {
        addMessage({
          role: 'assistant',
          content: '',
          agentId,
          isLoading: true,
        });
        const lastMsg = messages[messages.length];
        if (lastMsg) loadingMessageIds.push(lastMsg.id);
      }
    });

    setIsLoading(true);

    try {
      if (!apiConfig.apiKey || !apiConfig.groupId) {
        throw new Error('请先在设置中配置API密钥');
      }

      const apiService = new MiniMaxApiService(apiConfig.apiKey, apiConfig.groupId);

      // Prepare conversation history
      const conversationHistory = messages
        .filter((m) => !m.isLoading)
        .map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }));

      // Call each agent
      const agentPromises = activeAgents.map(async (agentId) => {
        const agent = availableAgents.find((a) => a.id === agentId);
        if (!agent) return null;

        try {
          const response = await apiService.chat(agent, userMessage, conversationHistory);
          return { agentId, response };
        } catch (error) {
          return { agentId, response: {
            agentId,
            content: error instanceof Error ? error.message : '请求失败',
            timestamp: Date.now(),
            success: false,
            error: error instanceof Error ? error.message : '未知错误'
          }};
        }
      });

      const results = await Promise.all(agentPromises);

      // Update messages with responses
      results.forEach((result, index) => {
        if (result) {
          const loadingMsgIndex = messages.findIndex(
            (m, i) => i >= messages.length - activeAgents.length && m.agentId === result.agentId && m.isLoading
          );
          if (loadingMsgIndex !== -1) {
            const msgId = messages[loadingMsgIndex]?.id;
            if (msgId) {
              updateMessage(msgId, {
                content: result.response.content || result.response.error || '分析失败',
                isLoading: false,
                success: result.response.success,
              });
            }
          }
        }
      });

      // Add consensus message
      if (results.filter(r => r?.response.success).length > 1) {
        const successfulResponses = results.filter(r => r?.response.success);
        addMessage({
          role: 'assistant',
          content: `【综合分析】来自 ${successfulResponses.length} 位金融专家的交叉比对已完成。`,
          agentId: 'consensus',
          isLoading: false,
        });
      }
    } catch (error) {
      console.error('API Error:', error);
      addMessage({
        role: 'assistant',
        content: `错误: ${error instanceof Error ? error.message : '未知错误'}`,
        agentId: 'system',
        isLoading: false,
      });
    }

    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex h-screen bg-[#0F172A]">
      {/* Sidebar */}
      <div className="w-64 bg-[#1E293B] border-r border-white/10 flex flex-col">
        <div className="p-4 border-b border-white/10">
          <button
            onClick={() => createSession()}
            className="w-full py-2 px-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <MessageSquare size={18} />
            新建对话
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                currentSession?.id === session.id
                  ? 'bg-[#6366F1]/20 border border-[#6366F1]/50'
                  : 'hover:bg-white/5'
              }`}
              onClick={() => selectSession(session.id)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm truncate">{session.title}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(session.id);
                  }}
                  className="p-1 hover:bg-white/10 rounded"
                >
                  <Trash2 size={14} className="text-[#94A3B8]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('chat')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm transition-colors ${
                viewMode === 'chat'
                  ? 'bg-[#6366F1] text-white'
                  : 'bg-white/5 text-[#94A3B8] hover:bg-white/10'
              }`}
            >
              <MessageSquare size={16} className="mx-auto" />
            </button>
            <button
              onClick={() => setViewMode('comparison')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm transition-colors ${
                viewMode === 'comparison'
                  ? 'bg-[#6366F1] text-white'
                  : 'bg-white/5 text-[#94A3B8] hover:bg-white/10'
              }`}
            >
              <BarChart3 size={16} className="mx-auto" />
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="flex-1 py-2 px-3 rounded-lg text-sm bg-white/5 text-[#94A3B8] hover:bg-white/10 transition-colors"
            >
              <Settings size={16} className="mx-auto" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Agent Panel */}
        <AgentPanel />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-md">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center">
                  <MessageSquare size={40} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-3 gradient-text">
                  智能金融分析助手
                </h2>
                <p className="text-[#94A3B8] mb-6">
                  选择上方的金融专家，输入您的问题，获取多角度交叉比对分析
                </p>
                <div className="grid grid-cols-2 gap-3 text-left">
                  {[
                    '分析贵州茅台的最新投资价值',
                    '对比宁德时代与比亚迪的竞争力',
                    '评估当前A股市场整体风险',
                    '分析美联储加息对港股的影响',
                  ].map((example, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(example)}
                      className="p-3 text-sm bg-white/5 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors text-left"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 glass">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
            <div className="relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入您的金融问题..."
                className="w-full p-4 pr-24 bg-[#1E293B] border border-white/10 rounded-xl resize-none focus:border-[#6366F1] transition-colors"
                rows={1}
                disabled={isLoading}
              />
              <div className="absolute right-2 bottom-2 flex gap-2">
                {input.trim() && (
                  <button
                    type="button"
                    onClick={() => setInput('')}
                    className="p-2 text-[#94A3B8] hover:text-white transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                >
                  {isLoading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Send size={20} />
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-[#94A3B8]">
              <span>按 Enter 发送，Shift + Enter 换行</span>
              <span>
                {isLoading ? '分析中...' : `${activeAgents.length} 位专家正在分析`}
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Settings Modal */}
      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} />}
    </div>
  );
};

export default ChatInterface;
