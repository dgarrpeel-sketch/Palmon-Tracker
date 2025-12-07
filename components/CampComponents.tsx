
import React from 'react';
import { Building, OwnedPalmon } from '../types';
import { PALMON_SPECIES, TRAIT_TIER_COLORS } from '../constants';
import { Plus, X, Star, Briefcase } from 'lucide-react';

interface WorkerSlotProps {
  assignedPalmon?: OwnedPalmon;
  onAssign?: () => void;
  onRemove?: () => void;
}

export const WorkerSlot: React.FC<WorkerSlotProps> = ({ assignedPalmon, onAssign, onRemove }) => {
    // Extract Production/Timer traits for the mini display
    const productionTraits = assignedPalmon?.traits.filter(t => t.category === 'Production' || t.category === 'Timer') || [];

    return (
        <div 
            onClick={assignedPalmon ? onRemove : onAssign}
            className={`
                relative h-28 w-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all shadow-md group
                ${assignedPalmon 
                    ? 'bg-slate-800 border-slate-600 hover:border-brand-500' 
                    : 'bg-white/5 border-slate-700 hover:border-slate-500 hover:bg-white/10'
                }
            `}
        >
            {assignedPalmon ? (
                <>
                    <img 
                        src={PALMON_SPECIES.find(s => s.id === assignedPalmon.speciesId)?.imageUrl} 
                        alt={assignedPalmon.nickname}
                        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-90"></div>
                    
                    {/* Level Badge */}
                    <div className="absolute top-1 left-1 bg-slate-900/80 text-white text-[8px] font-bold px-1 rounded backdrop-blur-sm">
                        Lv{assignedPalmon.level}
                    </div>

                    {/* Assigned Indicator */}
                    <div className="absolute top-1 right-1 bg-indigo-500 text-white p-0.5 rounded shadow-lg">
                        <Briefcase size={8} />
                    </div>

                    {/* Trait Tier Badges (S A B) */}
                    <div className="absolute bottom-5 flex gap-0.5 justify-center w-full px-1">
                        {productionTraits.slice(0, 3).map((t, i) => {
                             const colorClass = TRAIT_TIER_COLORS[t.tier] || 'bg-slate-500 text-white';
                             const cleanClass = colorClass.split(' ').filter(c => !c.startsWith('border-')).join(' ');
                            return (
                                <div 
                                    key={i} 
                                    className={`text-[8px] font-black w-3 h-3 rounded flex items-center justify-center leading-none ${cleanClass} shadow-sm`}
                                >
                                    {t.tier[0]}
                                </div>
                            );
                        })}
                    </div>

                    {/* Star Rating */}
                     <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-[1px]">
                       {[...Array(5)].map((_, i) => (
                            <Star 
                                key={i} 
                                size={8} 
                                className={`${i < Math.floor(assignedPalmon.starSegments/5) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'}`} 
                            />
                       ))}
                    </div>
                </>
            ) : (
                <Plus size={24} className="text-slate-600 group-hover:text-slate-400" />
            )}
        </div>
    );
};

interface BuildingCardProps {
    building: Building;
    assignedPalmons: OwnedPalmon[];
    onClick: () => void;
}

export const BuildingCard: React.FC<BuildingCardProps> = ({ building, assignedPalmons, onClick }) => {
    return (
        <div className="bg-blue-50/5 border border-blue-200/20 rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden group">
            {/* Header */}
            <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-xl bg-slate-800 relative overflow-hidden border border-slate-600 shrink-0">
                    <img src={building.imageUrl} alt={building.name} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 w-full bg-black/60 text-[10px] text-center font-bold py-0.5 text-white">
                        {building.name}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-400">Lvl {building.level}</div>
                    <div className="flex flex-col gap-1 mt-1">
                         {building.bonuses.slice(0, 1).map((bonus, i) => (
                             <div key={i} className="text-xs font-medium text-emerald-400 truncate">{bonus}</div>
                         ))}
                    </div>
                </div>
            </div>

            {/* Slots */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                 {[...Array(building.maxSlots)].map((_, idx) => {
                     const palmon = assignedPalmons[idx];
                     return (
                         <div key={idx} className="shrink-0" onClick={onClick}>
                             <WorkerSlot assignedPalmon={palmon} />
                         </div>
                     );
                 })}
            </div>
        </div>
    );
};

interface BuildingModalProps {
    building: Building;
    assignedPalmons: OwnedPalmon[];
    onClose: () => void;
    onAssign: (slotIndex: number) => void;
    onRemove: (palmonId: string) => void;
}

export const BuildingModal: React.FC<BuildingModalProps> = ({ building, assignedPalmons, onClose, onAssign, onRemove }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
             <div className="bg-slate-100 dark:bg-slate-900 w-full max-w-md rounded-[2rem] overflow-hidden shadow-2xl relative flex flex-col">
                 
                 {/* Header Bar */}
                 <div className="bg-slate-900 p-4 flex justify-between items-center border-b border-slate-800">
                     <h3 className="text-xl font-bold text-white">Details</h3>
                     <button onClick={onClose} className="bg-red-500 hover:bg-red-600 p-1.5 rounded-lg text-white transition-colors">
                         <X size={20} />
                     </button>
                 </div>

                 {/* Building Info */}
                 <div className="p-6 relative">
                      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none"></div>
                      <div className="flex justify-between items-start mb-6 relative z-10">
                          <img src={building.imageUrl} alt={building.name} className="w-32 h-32 object-cover rounded-xl shadow-lg border-4 border-slate-800" />
                          <div className="text-right">
                              <div className="text-blue-400 font-bold text-xl">Lvl {building.level}</div>
                              <div className="text-white font-black text-2xl">{building.name}</div>
                          </div>
                      </div>

                      {/* Bonuses List */}
                      <div className="space-y-2 mb-8 bg-blue-900/20 rounded-xl p-3">
                          {building.bonuses.map((bonus, i) => (
                              <div key={i} className="flex justify-between text-sm">
                                  <span className="font-bold text-slate-300">{bonus.split(':')[0]}:</span>
                                  <span className="font-bold text-emerald-400">{bonus.split(':')[1]}</span>
                              </div>
                          ))}
                      </div>

                      {/* Workers Grid */}
                      <div className="grid grid-cols-3 gap-3 mb-6 justify-center">
                           {[...Array(building.maxSlots)].map((_, idx) => {
                               const palmon = assignedPalmons[idx];
                               return (
                                   <div key={idx} className="flex justify-center">
                                     <WorkerSlot 
                                        assignedPalmon={palmon} 
                                        onAssign={() => onAssign(idx)}
                                        onRemove={() => palmon && onRemove(palmon.id)}
                                     />
                                   </div>
                               );
                           })}
                      </div>

                      {/* Quick Assign Button */}
                      <button className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white font-black text-lg rounded-xl shadow-lg shadow-brand-500/20 transition-all active:scale-95">
                          Quick Assign
                      </button>
                 </div>
             </div>
        </div>
    );
};
