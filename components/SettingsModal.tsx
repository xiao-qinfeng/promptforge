import React, { useState, useEffect } from 'react';
import { AIConfig, AIProviderType, Language } from '../types';
import { translations } from '../utils/i18n';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: AIConfig;
  onSave: (config: AIConfig) => void;
  lang: Language;
  onLangChange: (l: Language) => void;
}

const PRESETS = [
  { name: 'Gemini (Google)', provider: 'gemini', baseUrl: '', model: 'gemini-2.5-flash' },
  { name: 'DeepSeek', provider: 'openai-compatible', baseUrl: 'https://api.deepseek.com', model: 'deepseek-chat' },
  { name: 'Moonshot (Kimi)', provider: 'openai-compatible', baseUrl: 'https://api.moonshot.cn/v1', model: 'moonshot-v1-8k' },
  { name: 'Zhipu (GLM-4)', provider: 'openai-compatible', baseUrl: 'https://open.bigmodel.cn/api/paas/v4', model: 'glm-4' },
  { name: 'Qwen (Aliyun)', provider: 'openai-compatible', baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen-plus' },
  { name: 'OpenAI', provider: 'openai-compatible', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o' },
];

const SettingsModal: React.FC<Props> = ({ isOpen, onClose, config, onSave, lang, onLangChange }) => {
  const [localConfig, setLocalConfig] = useState<AIConfig>(config);
  const t = translations[lang];

  useEffect(() => {
    setLocalConfig(config);
  }, [config, isOpen]);

  if (!isOpen) return null;

  const handlePresetClick = (preset: any) => {
    setLocalConfig({
      ...localConfig,
      provider: preset.provider as AIProviderType,
      baseUrl: preset.baseUrl,
      modelName: preset.model
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-zinc-900 w-full max-w-lg rounded-xl border border-forge-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-xl font-mono font-bold text-white tracking-widest">{t.settings}</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white">✕</button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Language Selector */}
          <div>
             <label className="block text-xs font-mono text-zinc-500 uppercase mb-2">{t.language}</label>
             <div className="flex space-x-2">
               <button 
                 onClick={() => onLangChange('en')}
                 className={`px-4 py-2 rounded text-sm font-mono border ${lang === 'en' ? 'bg-forge-500 text-white border-forge-500' : 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}
               >
                 English
               </button>
               <button 
                 onClick={() => onLangChange('zh')}
                 className={`px-4 py-2 rounded text-sm font-mono border ${lang === 'zh' ? 'bg-forge-500 text-white border-forge-500' : 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}
               >
                 简体中文
               </button>
             </div>
          </div>

          {/* Presets */}
          <div>
            <label className="block text-xs font-mono text-zinc-500 uppercase mb-2">{t.presets}</label>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => handlePresetClick(p)}
                  className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded border border-white/5 text-xs text-zinc-300"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/5">
            <div>
              <label className="block text-xs font-mono text-zinc-500 uppercase mb-1">{t.provider}</label>
              <select 
                value={localConfig.provider}
                onChange={(e) => setLocalConfig({...localConfig, provider: e.target.value as AIProviderType})}
                className="w-full bg-zinc-950 border border-zinc-700 rounded p-2 text-white outline-none focus:border-forge-500"
              >
                <option value="gemini">Gemini Native (Google)</option>
                <option value="openai-compatible">OpenAI Compatible (Custom)</option>
              </select>
            </div>

            {localConfig.provider === 'openai-compatible' && (
              <div>
                <label className="block text-xs font-mono text-zinc-500 uppercase mb-1">{t.baseUrl}</label>
                <input 
                  type="text"
                  value={localConfig.baseUrl || ''}
                  onChange={(e) => setLocalConfig({...localConfig, baseUrl: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded p-2 text-white outline-none focus:border-forge-500 font-mono text-sm"
                  placeholder="https://api.provider.com/v1"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-mono text-zinc-500 uppercase mb-1">{t.apiKey}</label>
              <input 
                type="password"
                value={localConfig.apiKey}
                onChange={(e) => setLocalConfig({...localConfig, apiKey: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-700 rounded p-2 text-white outline-none focus:border-forge-500 font-mono text-sm"
                placeholder="sk-..."
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-500 uppercase mb-1">{t.modelName}</label>
              <input 
                type="text"
                value={localConfig.modelName}
                onChange={(e) => setLocalConfig({...localConfig, modelName: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-700 rounded p-2 text-white outline-none focus:border-forge-500 font-mono text-sm"
              />
            </div>
          </div>

          <button 
            onClick={() => onSave(localConfig)}
            className="w-full py-3 bg-forge-500 hover:bg-forge-900 text-white font-bold font-mono uppercase tracking-widest rounded transition-all"
          >
            {t.saveConfig}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
