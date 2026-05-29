import React from 'react';
import { Service } from '../types';
import * as Icons from 'lucide-react';

interface ServiceCardProps {
  key?: string | number;
  service: Service;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, onSelect }: ServiceCardProps) {
  // Safe dynamic lucide icon rendering
  const IconComponent = (Icons as any)[service.icon] || Icons.HelpCircle;

  return (
    <div 
      onClick={() => onSelect(service)}
      className="bg-[#20201f] p-8 rounded-xl border border-[#474551] hover:border-[#c5c0ff] transition-all duration-300 group flex flex-col items-start gap-4 cursor-pointer hover:shadow-lg hover:shadow-[#c5c0ff]/5 animate-in fade-in zoom-in-95 duration-200"
    >
      <div className="w-12 h-12 rounded-lg bg-[#c5c0ff]/10 flex items-center justify-center text-[#c5c0ff] group-hover:bg-[#c5c0ff]/20 group-hover:scale-105 transition-all duration-300">
        <IconComponent size={24} />
      </div>
      
      <h3 className="font-headline text-xl font-bold text-[#e5e2e1] group-hover:text-white transition-colors">
        {service.title}
      </h3>
      
      <p className="font-sans text-sm text-[#c8c4d3] leading-relaxed flex-grow">
        {service.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
        {service.technologies.slice(0, 3).map((tech, i) => (
          <span 
            key={i} 
            className="text-[10px] font-mono bg-[#1c1b1b] text-[#77d3ed] px-2 py-0.5 rounded border border-[#474551]/50"
          >
            {tech}
          </span>
        ))}
        {service.technologies.length > 3 && (
          <span className="text-[10px] font-mono bg-[#1c1b1b] text-[#c8c4d3] px-2 py-0.5 rounded">
            +{service.technologies.length - 3} más
          </span>
        )}
      </div>
      
      <div className="mt-4 pt-1 w-full text-right">
        <span className="text-xs font-mono text-[#c5c0ff] group-hover:text-[#77d3ed] transition-colors inline-flex items-center gap-1">
          Elegir o ver detalles &rarr;
        </span>
      </div>
    </div>
  );
}
