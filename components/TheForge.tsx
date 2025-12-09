import React, { useState } from 'react';
import { ArtifactType, AIConfig, Language } from '../types';
import { transmuteInput } from '../services/aiService';
import { translations } from '../utils/i18n';

interface Props {
  onArtifactCreated: (data: any, type: ArtifactType, originalInput: string) => void;
  config: AIConfig;
  lang: Language;
}

const TheForge: React.FC<Props> = ({ onArtifactCreated, config, lang }) => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<ArtifactType>(ArtifactType.PROMPT_PRODUCT);
  const [isForging, setIsForging] = useState(false);
  const t = translations[lang];

  const handleTransmute = async () => {
    if (!input.trim()) return;
    setIsForging(true);
    try {
      const result = await transmuteInput(input, mode, config, lang);
      if (result) {
        onArtifactCreated(result, mode, input);
        setInput('');
      }
    } catch (e) {
      console.error(e);
      alert(`Forge Error: ${(e as Error).message}`);
    } finally {
      setIsForging(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12 p-1">
      <div className="bg-zinc-900/50 border border-white/10 rounded-xl overflow-hidden relative group">
        
        {/* Glowing border effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-forge-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

        <div className="p-6 relative z-10">
          <div className="flex space-x-4 mb-4 border-b border-white/5 pb-2">
            <button
              onClick={() => setMode(ArtifactType.PROMPT_PRODUCT)}
              className={`pb-2 text-sm font-mono tracking-wider transition-colors ${mode === ArtifactType.PROMPT_PRODUCT ? 'text-forge-500 border-b-2 border-forge-500' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {t.modeProduct}
            </button>
            <button
              onClick={() => setMode(ArtifactType.INSPIRATION_SEED)}
              className={`pb-2 text-sm font-mono tracking-wider transition-colors ${mode === ArtifactType.INSPIRATION_SEED ? 'text-alchemy-gold border-b-2 border-alchemy-gold' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {t.modeInspiration}
            </button>
          </div>

          {mode === ArtifactType.PROMPT_PRODUCT && (
            <div className="mb-4">
              <p className="text-xs text-zinc-500 font-mono mb-3">
                {lang === 'zh' ? '没灵感？' : 'No inspiration?'}
                <button
                  onClick={() => setMode(ArtifactType.INSPIRATION_SEED)}
                  className="text-forge-500 hover:text-forge-400 transition-colors underline underline-offset-2 ml-1"
                >
                  {lang === 'zh' ? '去灵感炼金术看看' : 'Try Inspiration Alchemy'}
                </button>
              </p>
              <div className="flex flex-wrap gap-2">
                {lang === 'zh' ? (
                  <>
                    <button
                      onClick={() => setInput("输入出生日期，感受时间的流逝，生成人生时间轴和已度过的时间可视化")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      出生日期 → 时间感知
                    </button>
                    <button
                      onClick={() => setInput("记录每天的小确幸，月底自动生成幸福感报告和情绪趋势分析")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      小确幸 → 幸福报告
                    </button>
                    <button
                      onClick={() => setInput("扫描冰箱里的食材，根据现有食材推荐今晚的创意料理和食谱")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      冰箱食材 → 创意料理
                    </button>
                    <button
                      onClick={() => setInput("输入任意三个词语，生成一首藏头诗，可以设定主题和情感基调")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      三个词 → 藏头诗
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setInput("Enter your birth date to feel time flowing, generate a life timeline and visualize elapsed time")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      Birth Date → Time Perception
                    </button>
                    <button
                      onClick={() => setInput("Record daily small joys, automatically generate monthly happiness report and mood trend analysis")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      Small Joys → Happiness Report
                    </button>
                    <button
                      onClick={() => setInput("Scan ingredients in the fridge, recommend creative recipes for tonight based on available ingredients")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      Fridge Ingredients → Recipe
                    </button>
                    <button
                      onClick={() => setInput("Input any three words to generate an acrostic poem with customizable theme and emotional tone")}
                      className="text-xs px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-zinc-200 hover:bg-forge-900 hover:border-forge-500/30 transition-colors font-mono"
                    >
                      Three Words → Acrostic Poem
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === ArtifactType.PROMPT_PRODUCT ? t.placeholderProduct : t.placeholderInspiration}
            className="w-full h-32 bg-transparent text-white placeholder-zinc-600 font-sans text-lg outline-none resize-none"
          />

          <div className="flex justify-between items-center mt-4">
            <span className="text-xs text-zinc-600 font-mono">
              {mode === ArtifactType.PROMPT_PRODUCT ? t.outputProduct : t.outputInspiration}
            </span>
            <button
              onClick={handleTransmute}
              disabled={isForging || !input.trim()}
              className={`px-8 py-3 rounded-md font-mono font-bold text-sm tracking-widest transition-all ${
                isForging 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-forge-100 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]'
              }`}
            >
              {isForging ? t.transmuting : t.igniteForge}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheForge;
