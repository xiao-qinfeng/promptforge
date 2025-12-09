import React, { useEffect, useState } from 'react';
import { generateManifesto } from '../services/aiService';
import { AIConfig, Language } from '../types';
import { translations } from '../utils/i18n';

interface Props {
    config: AIConfig;
    lang: Language;
}

const Manifesto: React.FC<Props> = ({ config, lang }) => {
  const [text, setText] = useState("Forging Self-Concept...");
  const t = translations[lang];

  useEffect(() => {
    let mounted = true;
    setText(lang === 'en' ? "Forging Self-Concept..." : "正在锻造自我概念...");
    
    generateManifesto(config, lang).then(res => {
      if (mounted) setText(res);
    });
    return () => { mounted = false; };
  }, [config, lang]);

  return (
    <div className="max-w-4xl mx-auto my-16 px-6">
      <div className="border-l-2 border-forge-500 pl-6 py-2">
        <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">{t.selfReferential}</h2>
        <p className="text-xl font-serif text-zinc-300 italic leading-relaxed">
          "{text}"
        </p>
      </div>
    </div>
  );
};

export default Manifesto;
