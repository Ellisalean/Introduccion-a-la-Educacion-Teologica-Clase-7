
import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';

interface HotspotProps {
  title: string;
  subtitle: string;
  content: string;
  hotspots: {
    title: string;
    text: string;
    longContent: string;
    image: string;
  }[];
}

const HotspotViewer: React.FC<HotspotProps> = ({ title, subtitle, content, hotspots }) => {
  const [activePopup, setActivePopup] = useState<number | null>(null);

  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    return IconComponent ? <IconComponent size={24} /> : <LucideIcons.Info size={24} />;
  };

  return (
    <div className="h-full w-full bg-white p-12 text-slate-900">
      <div className="mb-12">
        <p className="text-red-500 font-bold uppercase tracking-[0.3em] text-xs">{subtitle}</p>
        <h1 className="text-5xl font-black uppercase tracking-tighter mt-2">{title}</h1>
        <p className="text-lg text-slate-600 mt-4 max-w-3xl">{content}</p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {hotspots.map((h, i) => (
          <div key={i} className={`p-10 ${i === 0 ? 'bg-[#0f172a]' : 'bg-[#ef4444]'} text-white`}>
            <div className="flex justify-between items-start mb-6">
               <h2 className="text-2xl font-black uppercase leading-tight">{h.title}</h2>
               <LucideIcons.Lightbulb size={24} />
            </div>
            <p className="mb-8 opacity-90">{h.text}</p>
            <button 
              onClick={() => setActivePopup(i)}
              className="flex items-center gap-2 font-black uppercase text-xs tracking-widest border-b border-white hover:opacity-75"
            >
              <LucideIcons.Search size={16} /> Read more
            </button>
          </div>
        ))}
      </div>

      {activePopup !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-20">
          <div className="bg-[#0f172a] text-white w-full max-w-4xl p-12 relative flex gap-8">
             <button onClick={() => setActivePopup(null)} className="absolute top-4 right-4 text-white">
                <LucideIcons.X size={32} />
             </button>
             <div className="flex-1 space-y-4">
                <LucideIcons.Lightbulb size={48} className="text-red-500" />
                <h2 className="text-3xl font-black uppercase">{hotspots[activePopup].title}</h2>
                <p className="text-lg opacity-90 leading-relaxed font-light">{hotspots[activePopup].longContent}</p>
             </div>
             <img src={hotspots[activePopup].image} className="w-1/3 object-cover" alt="" />
          </div>
        </div>
      )}
    </div>
  );
};

export default HotspotViewer;
