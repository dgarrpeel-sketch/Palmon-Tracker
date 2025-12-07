
import React from 'react';
import { OwnedPalmon, PalmonSpecies, PalmonType } from '../types';
import { PALMON_SPECIES, TYPE_COLORS, TRAIT_TIER_COLORS } from '../constants';
import { Swords, Shield, Plus, Star, Zap, Droplet, Flame, Mountain, ArrowLeftRight, GripHorizontal } from 'lucide-react';

interface PalmonCardProps {
  palmon: OwnedPalmon;
  onDelete: (id: string) => void;
  onEdit: (palmon: OwnedPalmon) => void;
  isReorderMode?: boolean;
  isSelected?: boolean; // This is the card currently being moved
  onClick?: () => void;
  onMoveStart?: () => void; // Trigger to start moving this specific card
}

const UNKNOWN_SPECIES: PalmonSpecies = {
    id: 'unknown',
    name: 'Unknown Species',
    type: [PalmonType.EARTH],
    description: 'Data missing or corrupted.',
    imageUrl: 'https://placehold.co/200x200?text=Unknown',
    baseStats: { hp: 10, attack: 10, defense: 10, speed: 10, stamina: 10 },
    rarity: 'R',
    role: 'Attacker',
    skills: []
};

export const PalmonCard: React.FC<PalmonCardProps> = ({ 
    palmon, 
    onDelete, 
    onEdit, 
    isReorderMode, 
    isSelected,
    onClick,
    onMoveStart
}) => {
  const species = PALMON_SPECIES.find(s => s.id === palmon.speciesId) || UNKNOWN_SPECIES;

  const starCount = Math.floor(palmon.starSegments / 5);
  const partialSegments = palmon.starSegments % 5;
  
  // Calculate total CP
  const cp = palmon.cp || (palmon.stats.hp + palmon.stats.attack + palmon.stats.defense + palmon.stats.speed + palmon.stats.stamina);

  const getRoleIcon = () => {
      switch(species.role) {
          case 'Attacker': return <Swords size={14} className="text-red-400" />;
          case 'Defender': return <Shield size={14} className="text-blue-400" />;
          case 'Supporter': return <Plus size={14} className="text-emerald-400" />;
          default: return <Swords size={14} />;
      }
  };

  const getTypeIcon = (type: PalmonType) => {
      switch(type) {
          case PalmonType.FIRE: return <Flame size={10} className="fill-current" />;
          case PalmonType.WATER: return <Droplet size={10} className="fill-current" />;
          case PalmonType.EARTH: return <Mountain size={10} className="fill-current" />;
          case PalmonType.ELECTRIC: return <Zap size={10} className="fill-current" />;
          default: return <Zap size={10} />;
      }
  };

  // If we are in reorder mode, but THIS card is not the one selected, it is a potential target.
  const isTarget = isReorderMode && !isSelected;

  return (
    <div 
        onClick={onClick}
        className={`relative group h-48 w-full rounded-xl border bg-slate-800 shadow-lg overflow-hidden select-none transition-all duration-200
            ${isSelected 
                    ? 'border-brand-400 ring-4 ring-brand-500/50 scale-95 z-30' 
                    : isTarget
                        ? 'border-slate-600 hover:border-brand-400 cursor-crosshair' 
                        : 'border-slate-700 hover:border-brand-500 cursor-pointer hover:shadow-brand-500/20 hover:-translate-y-1'
            }
        `}
    >
      {/* Full Background Image */}
      <img 
        src={species.imageUrl} 
        alt={palmon.nickname} 
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500
            ${isSelected ? 'opacity-100 grayscale-0 scale-105' : isTarget ? 'opacity-40 group-hover:opacity-60' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105'}
        `}
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
      />
      {/* Offline/Fallback Gradient */}
      <div className={`absolute inset-0 opacity-40 ${TYPE_COLORS[species.type[0]].replace('text-white', '')} mix-blend-multiply`}></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90"></div>

      {/* REORDER VISUALS */}
      {isSelected && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px] z-20 animate-pulse pointer-events-none">
               <div className="bg-brand-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-white/20">
                   Moving...
               </div>
          </div>
      )}

      {isTarget && (
          <div className="absolute inset-0 flex items-center justify-center bg-brand-500/0 group-hover:bg-brand-500/20 transition-colors z-20 pointer-events-none">
               <div className="opacity-0 group-hover:opacity-100 bg-slate-900 text-brand-400 px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-brand-500/50 transform scale-90 group-hover:scale-100 transition-all">
                   Place Here
               </div>
          </div>
      )}

      {/* Top Left: Type Badge */}
      <div className="absolute top-2 left-2 flex gap-1 z-10">
         {species.type.map(t => (
             <div key={t} className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${TYPE_COLORS[t]} shadow-sm`}>
                 {getTypeIcon(t)}
                 <span>{t}</span>
             </div>
         ))}
      </div>

      {/* Top Right: Actions */}
      <div className="absolute top-2 right-2 flex gap-1 z-20">
          {/* Move Button (Always visible or visible on group hover) */}
          {!isReorderMode && onMoveStart && (
             <button
                onClick={(e) => { e.stopPropagation(); onMoveStart(); }}
                className="bg-slate-900/80 hover:bg-brand-600 text-slate-300 hover:text-white p-1.5 rounded-lg border border-slate-700 backdrop-blur-sm transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                title="Move Card"
             >
                 <ArrowLeftRight size={14} />
             </button>
          )}

          {/* Role Icon */}
          <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-700 backdrop-blur-sm">
              {getRoleIcon()}
          </div>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          
          {/* Traits Preview Badges */}
          <div className="flex gap-1 mb-1.5">
             {palmon.traits.slice(0, 4).map((t, i) => {
                 // Clean up classes to remove thick borders for this small view
                 const colorClass = TRAIT_TIER_COLORS[t.tier] || 'bg-slate-600 text-white';
                 const cleanClass = colorClass.split(' ').filter(c => !c.startsWith('border-')).join(' ');
                 
                 return (
                    <div 
                        key={i} 
                        className={`w-4 h-4 rounded flex items-center justify-center text-[8px] font-black shadow-sm border border-white/20 ${cleanClass}`}
                        title={`${t.tier} - ${t.name}`}
                    >
                       {t.tier}
                    </div>
                 );
             })}
          </div>

          <div className="flex justify-between items-end mb-1">
              <h3 className="text-white font-bold truncate pr-2 text-sm drop-shadow-md">{palmon.nickname}</h3>
              <div className="text-[10px] text-brand-300 font-mono font-bold bg-slate-900/60 px-1 rounded">CP {cp.toLocaleString()}</div>
          </div>
          
          <div className="flex justify-between items-center">
             <span className="text-[10px] text-slate-300">Lvl {palmon.level}</span>
             
             {/* Stars */}
             <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => {
                    const isFull = i < starCount;
                    const isCurrent = i === starCount && partialSegments > 0;
                    return (
                        <Star 
                            key={i} 
                            size={8} 
                            className={`${isFull ? 'fill-yellow-400 text-yellow-400' : isCurrent ? 'fill-transparent text-yellow-400' : 'fill-transparent text-slate-600'}`} 
                        />
                    );
                })}
             </div>
          </div>
      </div>
    </div>
  );
};
