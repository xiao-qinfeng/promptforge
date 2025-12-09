import React from 'react';
import { CognitiveStats, Language } from '../types';
import { translations } from '../utils/i18n';

interface Props {
  stats: CognitiveStats;
  lang: Language;
  onOpenSettings: () => void;
}

const CognitiveDashboard: React.FC<Props> = ({ stats, lang, onOpenSettings }) => {
  const t = translations[lang];
  return (
    <div className="w-full bg-void border-b border-white/10 p-4 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="h-6 w-6 bg-forge-500 rounded-sm animate-pulse-slow"></div>
          <h1 className="text-xl font-mono font-bold tracking-widest text-white">
            {t.appTitle}<span className="text-forge-500">{t.appTitleSuffix}</span>
          </h1>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-6 text-xs font-mono">
            <div className="flex flex-col items-end">
              <span className="text-zinc-500 uppercase tracking-wider">{t.cognitiveSavings}</span>
              <span className="text-forge-500 font-bold text-lg">{stats.bandwidthSaved.toFixed(1)} h</span>
            </div>
            <div className="flex flex-col items-end border-l border-white/10 pl-6">
              <span className="text-zinc-500 uppercase tracking-wider">{t.systemEntropy}</span>
              <span className="text-alchemy-gold font-bold text-lg">{(stats.entropyLevel * 100).toFixed(1)}%</span>
            </div>
          </div>
          
          <button 
            onClick={onOpenSettings}
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            title={t.settings}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CognitiveDashboard;
