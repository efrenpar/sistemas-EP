import React from 'react';
import { SuccessStory } from '../types';
import * as Icons from 'lucide-react';

interface SuccessStoryCardProps {
  key?: string | number;
  story: SuccessStory;
}

export default function SuccessStoryCard({ story }: SuccessStoryCardProps) {
  const IconComponent = (Icons as any)[story.icon] || Icons.TrendingUp;
  const ClientIconComponent = (Icons as any)[story.clientIcon] || Icons.User;

  // Custom colors and borders based on category for faithful replication of the screenshot
  const categoryStyles: { [key: string]: { border: string, text: string, decoration: string } } = {
    'FINTECH': { 
      border: 'border-l-4 border-l-[#c5c0ff]', 
      text: 'text-[#c5c0ff]', 
      decoration: 'bg-[#c5c0ff]/5' 
    },
    'RETAIL & E-COMMERCE': { 
      border: 'border-l-4 border-l-[#77d3ed]', 
      text: 'text-[#77d3ed]', 
      decoration: 'bg-[#77d3ed]/5' 
    },
    'INDUSTRIAL IOT': { 
      border: 'border-l-4 border-l-[#ffb3b6]', 
      text: 'text-[#ffb3b6]', 
      decoration: 'bg-[#ffb3b6]/5' 
    },
  };

  const defaultStyle = { 
    border: 'border-l-4 border-l-gray-400', 
    text: 'text-[#c8c4d3]', 
    decoration: 'bg-white/5' 
  };
  
  const style = categoryStyles[story.category.toUpperCase()] || defaultStyle;

  return (
    <div className={`bg-[#1c1b1b] border border-[#474551] rounded-xl p-8 flex flex-col gap-5 hover:shadow-xl hover:shadow-[#c5c0ff]/5 hover:border-[#77d3ed]/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom-6 duration-300 ${style.border}`}>
      
      <div className="flex justify-between items-start">
        <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${style.text}`}>
          {story.category}
        </span>
        <div className={`text-[#c5c0ff] ${style.decoration} p-2 rounded-lg`}>
          <IconComponent size={20} />
        </div>
      </div>
      
      <h4 className="font-headline text-lg font-bold text-[#e5e2e1]">
        {story.title}
      </h4>
      
      <p className="font-sans text-sm text-[#c8c4d3] leading-relaxed">
        {story.quote}
      </p>

      {/* Visual Stats display built in */}
      <div className="bg-[#131313] p-3 rounded border border-[#474551]/30 mt-1">
        <span className="text-xs font-mono text-[#77d3ed] font-medium block">
          {story.stats}
        </span>
      </div>
      
      <div className="mt-auto pt-4 border-t border-[#474551]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#353535] flex items-center justify-center text-[#77d3ed]">
            <ClientIconComponent size={14} />
          </div>
          <div>
            <span className="font-sans text-[10px] text-[#c8c4d3] block">Cliente</span>
            <span className="font-sans text-xs font-bold text-[#e5e2e1] block">
              {story.client}
            </span>
          </div>
        </div>

        {/* DETALLES button from mobile screenshot */}
        <button className="border border-[#474551] hover:border-[#c5c0ff] hover:bg-white/5 text-[#e5e2e1] px-5 py-2 rounded text-xs font-mono uppercase transition-all duration-200 active:scale-95 self-start sm:self-auto">
          Detalles
        </button>
      </div>
    </div>
  );
}
