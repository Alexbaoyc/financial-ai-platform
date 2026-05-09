import React from 'react';
import { TrendingUp, Shield, PieChart, FileText, Globe, User, Loader2 } from 'lucide-react';
import { Message } from '../../types';
import { useStore } from '../../store';

interface ChatMessageProps {
  message: Message;
}

const iconMap: Record<string, React.ReactNode> = {
  'market-analyst': <TrendingUp size={18} />,
  'risk-evaluator': <Shield size={18} />,
  'portfolio-optimizer': <PieChart size={18} />,
  'financial-reader': <FileText size={18} />,
  'macro-strategist': <Globe size={18} />,
  'consensus': <TrendingUp size={18} />,
  system: <User size={18} />,
};

const agentColors: Record<string, string> = {
  'market-analyst': '#6366F1',
  'risk-evaluator': '#EF4444',
  'portfolio-optimizer': '#10B981',
  'financial-reader': '#F59E0B',
  'macro-strategist': '#8B5CF6',
  'consensus': '#6366F1',
  system: '#94A3B8',
};

const agentNames: Record<string, string> = {
  'market-analyst': '市场趋势分析师',
  'risk-evaluator': '风险评估专家',
  'portfolio-optimizer': '投资组合优化师',
  'financial-reader': '财务报表解读师',
  'macro-strategist': '宏观策略分析师',
  'consensus': '综合分析',
  system: '系统',
};

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { availableAgents } = useStore();
  const isUser = message.role === 'user';
  const isAgent = message.role === 'assistant';
  const agent = message.agentId
    ? availableAgents.find((a) => a.id === message.agentId)
    : null;
  const color = agentColors[message.agentId || ''] || '#94A3B8';
  const agentName = agentNames[message.agentId || ''] || agent?.name || 'AI助手';

  return (
    <div
      className={`flex gap-3 animate-slide-up ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar */}
      <div
        className={`
          w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
          ${isUser
            ? 'bg-gradient-to-br from-[#6366F1] to-[#8B5CF6]'
            : message.isLoading
            ? 'bg-[#1E293B] border border-white/10'
            : ''
          }
        `}
        style={{
          backgroundColor: isUser ? undefined : message.isLoading ? undefined : `${color}20`,
          color: isUser ? 'white' : color,
        }}
      >
        {message.isLoading ? (
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        ) : (
          isUser ? <User size={18} /> : iconMap[message.agentId || ''] || <User size={18} />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`
          max-w-[75%] rounded-2xl px-4 py-3
          ${isUser ? 'message-user text-white' : 'message-agent'}
        `}
      >
        {isAgent && (
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
            <span className="text-sm font-medium" style={{ color }}>
              {agentName}
            </span>
            {message.isLoading && (
              <span className="text-xs text-[#94A3B8]">正在分析...</span>
            )}
          </div>
        )}

        {message.isLoading ? (
          <div className="typing-cursor text-[#94A3B8]">正在思考中</div>
        ) : (
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {formatContent(message.content)}
          </div>
        )}
      </div>
    </div>
  );
};

// Simple markdown-like formatting
const formatContent = (content: string): React.ReactNode => {
  // Handle code blocks
  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const code = part.slice(3, -3).trim();
      return (
        <pre
          key={index}
          className="bg-black/30 rounded-lg p-3 my-2 overflow-x-auto font-mono text-xs"
        >
          <code>{code}</code>
        </pre>
      );
    }

    // Handle bold
    part = part.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Handle line breaks
    return (
      <span key={index}>
        {part.split('\n').map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br />}
            <span dangerouslySetInnerHTML={{ __html: line }} />
          </React.Fragment>
        ))}
      </span>
    );
  });
};

export default ChatMessage;
