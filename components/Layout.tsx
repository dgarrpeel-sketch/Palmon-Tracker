import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ 
  title, 
  children, 
  defaultOpen = true, 
  className = "",
  icon,
  rightElement
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`bg-slate-800/40 border border-slate-700/50 rounded-xl overflow-hidden mb-6 shadow-sm ${className}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-slate-800/80 hover:bg-slate-750 transition-colors backdrop-blur-sm group"
      >
        <div className="flex items-center gap-3">
            {icon && <span className="text-brand-400 group-hover:text-brand-300 transition-colors">{icon}</span>}
            <h3 className="text-lg font-bold text-white group-hover:text-brand-100 transition-colors">{title}</h3>
        </div>
        <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
            {rightElement}
            <div 
                className="cursor-pointer p-1 rounded-full hover:bg-white/10"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <ChevronUp className="text-slate-400" size={20} /> : <ChevronDown className="text-slate-400" size={20} />}
            </div>
        </div>
      </button>
      
      {isOpen && (
        <div className="p-4 border-t border-slate-700/50 animate-in slide-in-from-top-2 duration-200">
            {children}
        </div>
      )}
    </div>
  );
};