import React, { useEffect, useState } from 'react';
import { Artifact, ArtifactType } from '../types';
import { translations } from '../utils/i18n';

interface Props {
  artifact: Artifact;
  onClick: () => void;
  lang: 'en' | 'zh';
}

const ArtifactCard: React.FC<Props> = ({ artifact, onClick, lang }) => {
  const [hoursLeft, setHoursLeft] = useState(48);
  const t = translations[lang];
  
  // Handle parsing carefully as content might be partial if error occurred
  let data: any = {};
  try {
    data = JSON.parse(artifact.content);
  } catch (e) {
    data = { productName: 'Corrupted Artifact', elevatorPitch: 'Data parsing error' };
  }

  useEffect(() => {
    const checkDecay = () => {
      const now = Date.now();
      const left = (artifact.expiresAt - now) / (1000 * 60 * 60);
      setHoursLeft(left);
    };
    checkDecay();
    const interval = setInterval(checkDecay, 60000);
    return () => clearInterval(interval);
  }, [artifact.expiresAt]);

  const isDecayed = hoursLeft <= 0;

  return (
    <div 
      onClick={onClick}
      className={`
        relative p-6 rounded-lg border transition-all duration-300 cursor-pointer group h-full flex flex-col justify-between
        ${isDecayed 
          ? 'bg-zinc-900/20 border-zinc-800 grayscale opacity-50' 
          : 'bg-zinc-900 border-white/5 hover:border-forge-500/50 hover:bg-zinc-800/50'
        }
      `}
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <span className={`text-[10px] font-mono px-2 py-1 rounded border ${
            artifact.type === ArtifactType.PROMPT_PRODUCT 
              ? 'border-forge-500/30 text-forge-500' 
              : 'border-alchemy-gold/30 text-alchemy-gold'
          }`}>
            {artifact.type === ArtifactType.PROMPT_PRODUCT ? t.asset : t.seed}
          </span>
          {!isDecayed && (
             <span className="text-[10px] font-mono text-zinc-500 animate-pulse">
               {hoursLeft.toFixed(1)}{t.untilAuction}
             </span>
          )}
          {isDecayed && <span className="text-[10px] font-mono text-red-500">{t.auctioned}</span>}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 leading-tight">
          {data.productName || data.conceptName}
        </h3>

        <p className="text-sm text-zinc-400 line-clamp-3 mb-4">
          {artifact.type === ArtifactType.PROMPT_PRODUCT 
            ? data.elevatorPitch 
            : data.philosophicalAngle}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
        {data.tags && data.tags.slice(0, 3).map((tag: string) => (
          <span key={tag} className="text-xs text-zinc-500">#{tag}</span>
        ))}
      </div>
    </div>
  );
};

export default ArtifactCard;
