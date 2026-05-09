import React from 'react';
import { TrendingUp, Shield, PieChart, FileText, Globe, Sparkles } from 'lucide-react';
import { useStore } from '../../store';

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={24} />,
  Shield: <Shield size={24} />,
  PieChart: <PieChart size={24} />,
  FileText: <FileText size={24} />,
  Globe: <Globe size={24} />,
};

const AgentPanel: React.FC = () => {
  const { availableAgents, activeAgents, toggleAgent } = useStore();

  return (
    <div className="bg-[#1E293B] border-b border-white/10 px-4 py-3">
      <div className="flex items-center gap-3 mb-3">
        <Sparkles size={18} className="text-[#6366F1]" />
        <span className="text-sm font-medium text-[#94A3B8]">金融专家套组</span>
        <span className="text-xs bg-[#6366F1]/20 text-[#6366F1] px-2 py-0.5 rounded-full">
          {activeAgents.length} / {availableAgents.length} 已启用
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableAgents.map((agent) => {
          const isActive = activeAgents.includes(agent.id);
          return (
            <button
              key={agent.id}
              onClick={() => toggleAgent(agent.id)}
              className={`
                agent-card rounded-xl px-4 py-3 flex items-center gap-3 transition-all
                ${isActive ? 'active' : 'opacity-60'}
              `}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: isActive ? agent.color : `${agent.color}40`,
                  color: isActive ? 'white' : agent.color,
                }}
              >
                {iconMap[agent.icon] || <Sparkles size={24} />}
              </div>
              <div className="text-left">
                <div className="font-medium text-sm">{agent.name}</div>
                <div className="text-xs text-[#94A3B8] hidden sm:block">
                  {agent.description}
                </div>
              </div>
              <div
                className={`
                  w-5 h-5 rounded-full border-2 ml-2 transition-all
                  ${isActive
                    ? 'border-[#10B981] bg-[#10B981]'
                    : 'border-[#94A3B8]'
                  }
                `}
              >
                {isActive && (
                  <svg viewBox="0 0 20 20" fill="white" className="w-full h-full">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {activeAgents.length > 1 && (
        <div className="mt-3 text-xs text-[#94A3B8]">
          <span className="text-[#10B981]">多专家模式:</span> 您的提问将被{' '}
          <span className="text-white font-medium">{activeAgents.length}</span>{' '}
          位金融专家同时分析，结果将进行交叉比对
        </div>
      )}
    </div>
  );
};

export default AgentPanel;
