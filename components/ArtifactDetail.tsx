import React, { useState } from 'react';
import { Artifact, ArtifactType, Language } from '../types';
import { translations } from '../utils/i18n';

interface Props {
  artifact: Artifact;
  onClose: () => void;
  onVerify: (id: string) => void;
  lang: Language;
}

const ArtifactDetail: React.FC<Props> = ({ artifact, onClose, onVerify, lang }) => {
  const t = translations[lang];
  let data: any = {};
  try {
     data = JSON.parse(artifact.content);
  } catch (e) {
     data = { productName: 'Error', optimizedPrompt: 'Error parsing content' };
  }
  
  const [humanInput, setHumanInput] = useState('');
  
  // Paradox Constraint: Minimum characters required for empathy verification
  const MIN_HUMAN_CHARS = 50;
  const isHumanCheckPassed = humanInput.length >= MIN_HUMAN_CHARS || artifact.isHumanVerified;

  const handleVerify = () => {
    if (humanInput.length >= MIN_HUMAN_CHARS) {
      onVerify(artifact.id);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-white/10 shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-start sticky top-0 bg-zinc-900 z-10">
          <div>
            <h2 className="text-2xl font-bold text-white font-mono">
              {data.productName || data.conceptName}
            </h2>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded">
                {data.version || 'v0.1-alpha'}
              </span>
              <span className="text-xs bg-forge-900/50 text-forge-100 px-2 py-1 rounded">
                -{data.cognitiveSavings} hrs
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white">✕</button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          
          {/* Section: The Core Artifact */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">
              {artifact.type === ArtifactType.PROMPT_PRODUCT ? t.optimizedPrompt : t.strategicDNA}
            </h3>
            
            {artifact.type === ArtifactType.PROMPT_PRODUCT ? (
              <div className="bg-black p-4 rounded-md border border-zinc-800 font-mono text-sm text-green-400 whitespace-pre-wrap">
                {data.optimizedPrompt}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/20 p-4 rounded">
                  <h4 className="text-white font-bold mb-2">{t.userStories}</h4>
                  <ul className="list-disc pl-4 space-y-2 text-sm text-zinc-300">
                    {data.userStories?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div className="bg-zinc-800/20 p-4 rounded">
                  <h4 className="text-white font-bold mb-2">{t.mvpFeatures}</h4>
                  <ul className="list-disc pl-4 space-y-2 text-sm text-zinc-300">
                    {data.mvpFeatures?.map((f: string, i: number) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Section: Commercial Metadata */}
          <div className="grid grid-cols-2 gap-4">
             <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase">{t.pricingModel}</h4>
                <p className="text-white">{data.pricingModel || 'Subscription based on complexity'}</p>
             </div>
             <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase">{t.philosophicalAngle}</h4>
                <p className="text-white italic">"{data.philosophicalAngle || data.elevatorPitch}"</p>
             </div>
          </div>

          {/* Section: The Human Reserve (Paradox Design) */}
          <div className="bg-red-900/10 border border-red-900/30 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" className="text-red-500"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
            </div>
            
            <h3 className="text-red-400 font-mono font-bold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              {t.humanReserve}
            </h3>
            <p className="text-sm text-red-200/70 mb-4">
              {t.humanReserveDesc}
            </p>
            
            {!artifact.isHumanVerified ? (
              <>
                <textarea
                  value={humanInput}
                  onChange={(e) => setHumanInput(e.target.value)}
                  placeholder={t.verifyPlaceholder}
                  className="w-full bg-black/50 border border-red-900/30 rounded p-3 text-sm text-white placeholder-red-900/50 focus:border-red-500 outline-none transition-colors"
                  rows={3}
                />
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-xs text-red-500/80 font-mono">{humanInput.length} / {MIN_HUMAN_CHARS}</span>
                  <button 
                    onClick={handleVerify}
                    disabled={!isHumanCheckPassed}
                    className={`px-4 py-2 text-xs font-bold rounded uppercase tracking-widest ${isHumanCheckPassed ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
                  >
                    {t.certifyHumanity}
                  </button>
                </div>
              </>
            ) : (
               <div className="text-green-500 font-mono text-sm border border-green-900/30 bg-green-900/10 p-2 rounded flex items-center gap-2">
                 <span>✓</span> {t.humanityVerified}
               </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArtifactDetail;
