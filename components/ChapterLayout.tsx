import React from 'react';
import * as LucideIcons from 'lucide-react';

interface ChapterLayoutProps {
  title: string;
  headerImage: string;
  icon: string;
  bodyText: string;
}

const ChapterLayout: React.FC<ChapterLayoutProps> = ({ title, headerImage, icon, bodyText }) => {
  const IconComponent = (LucideIcons as any)[icon] || LucideIcons.HelpCircle;

  return (
    <div className="flex flex-col w-full h-full bg-white">
      {/* Top Section */}
      <div className="relative w-full h-[40%] overflow-hidden">
        <img src={headerImage} alt="Header" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="absolute top-10 left-10 text-red-600">
           <p className="font-bold tracking-widest text-sm mb-0">FASTER COURSE</p>
           <h1 className="text-4xl font-black uppercase tracking-tight">{title}</h1>
        </div>
      </div>

      {/* Red Bottom Section */}
      <div className="w-full h-[60%] bg-red-500 text-white p-12 flex items-start justify-center pt-8">
        <div className="max-w-5xl mx-auto flex items-center gap-10">
          <div className="border border-white/50 rounded-full p-6 shrink-0">
            <IconComponent size={48} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">{title}</h2>
            <p className="text-lg leading-relaxed">{bodyText}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChapterLayout;
