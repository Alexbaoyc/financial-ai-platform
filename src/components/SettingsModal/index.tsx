import React, { useState } from 'react';
import { X, Key, AlertCircle, CheckCircle } from 'lucide-react';
import { useStore } from '../../store';

interface SettingsModalProps {
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { apiConfig, setApiConfig } = useStore();
  const [apiKey, setApiKey] = useState(apiConfig.apiKey);
  const [groupId, setGroupId] = useState(apiConfig.groupId);
  const [showKey, setShowKey] = useState(false);
  const [errors, setErrors] = useState<{ apiKey?: string; groupId?: string }>({});
  const [saved, setSaved] = useState(false);

  const validate = () => {
    const newErrors: { apiKey?: string; groupId?: string } = {};

    if (!apiKey.trim()) {
      newErrors.apiKey = 'API密钥不能为空';
    } else if (apiKey.length < 20) {
      newErrors.apiKey = 'API密钥格式不正确';
    }

    if (!groupId.trim()) {
      newErrors.groupId = 'Group ID不能为空';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      setApiConfig({ apiKey: apiKey.trim(), groupId: groupId.trim() });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#1E293B] rounded-2xl w-full max-w-lg mx-4 border border-white/10">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-lg font-semibold">API配置</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* API Key */}
          <div>
            <label className="block text-sm font-medium mb-2">
              <Key size={16} className="inline mr-2" />
              MiniMax API 密钥
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="输入您的API密钥"
                className={`
                  w-full p-3 pr-10 bg-[#0F172A] border rounded-lg
                  ${errors.apiKey ? 'border-red-500' : 'border-white/10'}
                  focus:border-[#6366F1] transition-colors
                `}
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
              >
                {showKey ? '隐藏' : '显示'}
              </button>
            </div>
            {errors.apiKey && (
              <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.apiKey}
              </p>
            )}
          </div>

          {/* Group ID */}
          <div>
            <label className="block text-sm font-medium mb-2">
              <Key size={16} className="inline mr-2" />
              Group ID
            </label>
            <input
              type="text"
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              placeholder="输入您的Group ID"
              className={`
                w-full p-3 bg-[#0F172A] border rounded-lg
                ${errors.groupId ? 'border-red-500' : 'border-white/10'}
                focus:border-[#6366F1] transition-colors
              `}
            />
            {errors.groupId && (
              <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.groupId}
              </p>
            )}
          </div>

          {/* Info */}
          <div className="bg-[#0F172A] rounded-lg p-4">
            <h3 className="font-medium mb-2 flex items-center gap-2">
              <AlertCircle size={16} className="text-[#F59E0B]" />
              如何获取API密钥
            </h3>
            <ol className="text-sm text-[#94A3B8] space-y-2 list-decimal list-inside">
              <li>登录 MiniMax 开放平台</li>
              <li>进入"开发者中心" → "API密钥"</li>
              <li>创建新密钥并妥善保存</li>
              <li>复制密钥和Group ID到此处</li>
            </ol>
          </div>

          {/* Saved Message */}
          {saved && (
            <div className="bg-[#10B981]/20 border border-[#10B981] rounded-lg p-3 flex items-center gap-2">
              <CheckCircle size={18} className="text-[#10B981]" />
              <span className="text-sm text-[#10B981]">配置已保存</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[#94A3B8] hover:text-white transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            保存配置
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
