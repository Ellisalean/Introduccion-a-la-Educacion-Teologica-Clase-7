
import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';

interface KeynoteItem {
  title: string;
  text: string;
  longContent: string;
  icon: string;
}

interface KeynoteGridProps {
  title: string;
  subtitle: string;
  content: string;
  items: KeynoteItem[];
}

const KeynoteGrid: React.FC<KeynoteGridProps> = ({ title, subtitle, content, items }) => {
  const [activePopup, setActivePopup] = useState<number | null>(null);

  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    return IconComponent ? <IconComponent size={32} strokeWidth={1.5} /> : <LucideIcons.Info size={32} />;
  };

  return (
    <div className="h-full w-full bg-slate-200 p-8 lg:p-12 text-slate-900">
      <div className="mb-10">
        <p className="text-red-500 font-bold uppercase tracking-[0.2em] text-xs">{subtitle}</p>
        <h1 className="text-4xl font-black uppercase tracking-tighter mt-2">{title}</h1>
        {content && <p className="mt-4 text-slate-600">{content}</p>}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <div key={i} className="bg-white shadow-sm flex flex-col h-full">
             <div className="p-6 flex-grow">
               <div className="mb-4 text-red-500">
                 {renderIcon(item.icon)}
               </div>
               <div>
                 <h2 className="text-xl font-bold uppercase mb-2 leading-tight">{item.title}</h2>
                 <p className="text-sm text-slate-600 mb-6">{item.text}</p>
               </div>
             </div>
             <button 
              onClick={() => setActivePopup(i)}
              className="w-full flex items-center justify-center gap-2 font-black uppercase text-sm tracking-widest h-14 bg-[#0f172a] text-white hover:bg-[#ef4444] transition-colors"
            >
              <LucideIcons.Search size={16} /> Read more
            </button>
          </div>
        ))}
      </div>

      {activePopup !== null && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-10">
          <div className="bg-white text-slate-900 w-full max-w-4xl p-10 relative shadow-2xl">
             <button onClick={() => setActivePopup(null)} className="absolute top-0 right-0 p-4 bg-red-500 text-white hover:bg-red-600 transition-colors">
                <LucideIcons.X size={32} />
             </button>
             <div className="flex gap-8">
                <div className="w-1/3 flex flex-col items-center text-center">
                   <div className="text-red-500 mb-4">{renderIcon(items[activePopup].icon)}</div>
                   <h2 className="text-xl font-black uppercase leading-tight">{items[activePopup].title}</h2>
                </div>
                <div className="w-2/3 columns-2 gap-8 text-md text-slate-700 leading-relaxed">
                   {items[activePopup].longContent}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KeynoteGrid;
