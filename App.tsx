import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import CognitiveDashboard from './components/CognitiveDashboard';
import TheForge from './components/TheForge';
import ArtifactCard from './components/ArtifactCard';
import ArtifactDetail from './components/ArtifactDetail';
import Manifesto from './components/Manifesto';
import SettingsModal from './components/SettingsModal';
import { Artifact, ArtifactType, CognitiveStats, AIConfig, Language } from './types';
import { translations } from './utils/i18n';

const DEFAULT_CONFIG: AIConfig = {
  provider: 'gemini',
  apiKey: process.env.API_KEY || '',
  baseUrl: '',
  modelName: 'gemini-2.5-flash'
};

const App: React.FC = () => {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Settings State
  const [aiConfig, setAiConfig] = useState<AIConfig>(() => {
    const saved = localStorage.getItem('pf_ai_config');
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });
  
  const [lang, setLang] = useState<Language>(() => {
     return (localStorage.getItem('pf_lang') as Language) || 'zh';
  });

  const [stats, setStats] = useState<CognitiveStats>({
    bandwidthSaved: 12.4, // Initial seeded value
    apiCost: 0.05,
    entropyLevel: 0.12
  });

  useEffect(() => {
    localStorage.setItem('pf_ai_config', JSON.stringify(aiConfig));
  }, [aiConfig]);

  useEffect(() => {
    localStorage.setItem('pf_lang', lang);
  }, [lang]);

  const handleArtifactCreated = (data: any, type: ArtifactType, originalInput: string) => {
    const newArtifact: Artifact = {
      id: uuidv4(),
      type,
      title: data.productName || data.conceptName,
      originalInput,
      content: JSON.stringify(data),
      createdAt: Date.now(),
      expiresAt: Date.now() + (48 * 60 * 60 * 1000), // 48 hours
      isHumanVerified: false,
      tags: data.tags || [],
    };

    setArtifacts(prev => [newArtifact, ...prev]);
    
    // Update Cognitive Economics
    setStats(prev => ({
      bandwidthSaved: prev.bandwidthSaved + (data.cognitiveSavings || 0.5),
      apiCost: prev.apiCost + 0.002,
      entropyLevel: Math.min(prev.entropyLevel + 0.01, 1.0)
    }));
  };

  const handleVerify = (id: string) => {
    setArtifacts(prev => prev.map(a => 
      a.id === id ? { ...a, isHumanVerified: true } : a
    ));
  };

  const selectedArtifact = artifacts.find(a => a.id === selectedArtifactId);
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-void text-zinc-200 pb-20 selection:bg-forge-500/30">
      <CognitiveDashboard 
        stats={stats} 
        lang={lang} 
        onOpenSettings={() => setIsSettingsOpen(true)} 
      />
      
      <main className="container mx-auto px-4">
        
        {/* The Transmutation Engine */}
        <TheForge 
            onArtifactCreated={handleArtifactCreated} 
            config={aiConfig} 
            lang={lang}
        />

        {/* The Marketplace / Garden */}
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-mono text-zinc-500 tracking-widest uppercase">
              {t.recentTransmutations} ({artifacts.length})
            </h2>
          </div>

          {artifacts.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-zinc-800 rounded-lg">
              <p className="text-zinc-600 font-mono">{t.forgeCold}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artifacts.map(artifact => (
                <div key={artifact.id} className="h-64">
                  <ArtifactCard 
                    artifact={artifact} 
                    onClick={() => setSelectedArtifactId(artifact.id)} 
                    lang={lang}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Self-Referential Footer */}
        <Manifesto config={aiConfig} lang={lang} />
        
      </main>

      {/* Modal Overlay */}
      {selectedArtifact && (
        <ArtifactDetail 
          artifact={selectedArtifact} 
          onClose={() => setSelectedArtifactId(null)}
          onVerify={handleVerify}
          lang={lang}
        />
      )}

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={aiConfig}
        onSave={(c) => { setAiConfig(c); setIsSettingsOpen(false); }}
        lang={lang}
        onLangChange={setLang}
      />
    </div>
  );
};

export default App;
