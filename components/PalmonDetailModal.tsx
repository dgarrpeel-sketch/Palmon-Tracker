
import React, { useState, useEffect, useRef } from 'react';
import { PalmonSpecies, OwnedPalmon, Trait, PalmonStats, Equipment } from '../types';
import { TYPE_COLORS, RARITY_COLORS, TRAITS_DATABASE, TRAIT_TIER_COLORS, PALMON_SPECIES } from '../constants';
import { parsePalmonStatsFromImage } from '../services/geminiService';
import { X, Shield, Swords, Star, Zap, Plus, Trash2, Check, Search, Edit2, Sparkles, Folder, ArrowUpCircle, Eye, Share2, ChevronUp, ChevronDown, CheckCircle2, Shirt, Sword, Droplet, Flame, Mountain, PaintBucket, ArrowUp, ArrowDown, Minus, Calculator, Save, GripVertical, ChevronLeft, ChevronRight, Copy, Camera, Loader2, Hammer } from 'lucide-react';

interface PalmonDetailModalProps {
  species: PalmonSpecies;
  palmon?: OwnedPalmon; // If provided, we are in "Edit/View Owned" mode
  onClose: () => void;
  onSave?: (updated: OwnedPalmon) => void;
  onDelete?: (id: string) => void;
  onDuplicate?: (palmon: OwnedPalmon) => void;
  onAddFromReference?: () => void;
  onSwitchSpecies?: (species: PalmonSpecies) => void;
  onEvolve?: (palmonId: string, targetSpeciesId: string) => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const PalmonDetailModal: React.FC<PalmonDetailModalProps> = ({ 
    species, 
    palmon: initialPalmon, 
    onClose, 
    onSave, 
    onDelete, 
    onDuplicate,
    onAddFromReference, 
    onSwitchSpecies,
    onEvolve,
    onNext,
    onPrev
}) => {
  // Local state for editing
  const [palmon, setPalmon] = useState<OwnedPalmon | undefined>(initialPalmon);
  const [isSaved, setIsSaved] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Trait Selector State
  const [isTraitSelectorOpen, setIsTraitSelectorOpen] = useState(false);
  const [tempTraits, setTempTraits] = useState<Trait[]>([]); // Multi-select state
  const [selectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [activeTab, setActiveTab] = useState<'attributes' | 'skills' | 'equipment'>('attributes');
  const [showRoleTooltip, setShowRoleTooltip] = useState(false);
  const [showProductionTooltip, setShowProductionTooltip] = useState(false);

  // Evolution Info
  const evoFrom = species.evolvesFrom ? PALMON_SPECIES.find(s => s.id === species.evolvesFrom) : null;
  const evoTo = species.evolvesTo ? PALMON_SPECIES.find(s => s.id === species.evolvesTo) : null;

  // Sync state when props change (Navigation or External Updates)
  useEffect(() => {
    setPalmon(initialPalmon);
  }, [initialPalmon, species.id]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (isTraitSelectorOpen) return; // Don't navigate if trait selector is open
        if (e.key === 'ArrowLeft' && onPrev) onPrev();
        if (e.key === 'ArrowRight' && onNext) onNext();
        if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, onClose, isTraitSelectorOpen]);

  const displayStats = palmon ? palmon.stats : species.baseStats;
  const displayCP = palmon ? palmon.cp : ((species.baseStats.attack + species.baseStats.hp + species.baseStats.defense) * 10);

  const handleUpdateField = (field: keyof OwnedPalmon, value: any) => {
    if (!palmon || !onSave) return;
    const updated = { ...palmon, [field]: value };
    setPalmon(updated);
    onSave(updated);
    
    // Trigger saved indicator
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 1500);
  };

  const handleUpdateStat = (stat: keyof PalmonStats, value: string) => {
      if (!palmon || !onSave) return;
      // Remove commas and non-digits for parsing
      const cleanValue = value.replace(/,/g, '').replace(/\D/g, '');
      const numValue = parseInt(cleanValue);
      
      if (!isNaN(numValue)) {
          const newStats = { ...palmon.stats, [stat]: numValue };
          handleUpdateField('stats', newStats);
      } else if (cleanValue === '') {
          // Allow clearing input temporarily (treat as 0)
          const newStats = { ...palmon.stats, [stat]: 0 };
          handleUpdateField('stats', newStats);
      }
  };
  
  const handleUpdateCP = (value: string) => {
      if (!palmon || !onSave) return;
      const cleanValue = value.replace(/,/g, '').replace(/\D/g, '');
      const numValue = parseInt(cleanValue);
      if (!isNaN(numValue)) {
          handleUpdateField('cp', numValue);
      } else if (cleanValue === '') {
          handleUpdateField('cp', 0);
      }
  };
  
  const handleAutoCalcCP = () => {
      if (!palmon) return;
      // Rough formula: (ATK + DEF + HP) + (Stars * 200) + (Level * 50)
      const stars = Math.floor(palmon.starSegments / 5);
      const statsSum = palmon.stats.attack + palmon.stats.defense + palmon.stats.hp;
      const calcCP = Math.floor(statsSum * 5 + (stars * 1000) + (palmon.level * 100));
      handleUpdateField('cp', calcCP);
  };

  const handleBlurField = (field: keyof OwnedPalmon, value: any) => {
     handleUpdateField(field, value);
  };

  const handleStarClick = (starIndex: number) => {
      if (!palmon) return;
      // Set to full star level (e.g. clicking 3rd star (index 2) sets 15 segments)
      const segments = (starIndex + 1) * 5;
      handleUpdateField('starSegments', segments);
  };

  const adjustSegments = (amount: number) => {
      if (!palmon) return;
      const current = palmon.starSegments;
      const next = Math.min(25, Math.max(0, current + amount));
      handleUpdateField('starSegments', next);
  };
  
  const adjustLevel = (amount: number) => {
      if (!palmon) return;
      const current = palmon.level;
      const next = Math.max(1, current + amount);
      handleUpdateField('level', next);
  };

  const handleDelete = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (onDelete && palmon) {
        onDelete(palmon.id);
    }
  };
  
  const handleDuplicate = () => {
      if (onDuplicate && palmon) {
          onDuplicate(palmon);
      }
  };

  const handleAddToCollection = () => {
      if (onAddFromReference) {
          onAddFromReference();
      }
  };
  
  const handleEvolutionAction = (targetSpecies: PalmonSpecies) => {
      if (palmon && onEvolve) {
          // Check for UR requirement if evolving UP
          if (species.rarity !== 'UR' && targetSpecies.id === species.evolvesTo) {
             alert("Only UR Palmon can evolve!");
             return;
          }
          onEvolve(palmon.id, targetSpecies.id);
      } else if (onSwitchSpecies) {
          onSwitchSpecies(targetSpecies);
      }
  };
  
  // --- SCANNING LOGIC ---
  const handleScanImage = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !palmon) return;
      
      setIsScanning(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
          try {
              const base64Data = (reader.result as string).split(',')[1];
              const data = await parsePalmonStatsFromImage(base64Data);
              
              // Apply Scanned Data
              let updated = { ...palmon };
              
              if (data.level) updated.level = data.level;
              if (data.cp) updated.cp = data.cp;
              if (data.starSegments !== undefined) updated.starSegments = data.starSegments;
              if (data.stats) {
                  updated.stats = { 
                      ...updated.stats, 
                      hp: data.stats.hp || updated.stats.hp,
                      attack: data.stats.attack || updated.stats.attack,
                      defense: data.stats.defense || updated.stats.defense
                  };
              }
              if (data.traits && Array.isArray(data.traits)) {
                  // Find matching traits in DB
                  const mappedTraits: Trait[] = [];
                  data.traits.forEach((t: any) => {
                      const found = TRAITS_DATABASE.find(dbT => 
                          dbT.name.toLowerCase() === t.name.toLowerCase() && 
                          dbT.tier.toLowerCase() === t.tier.toLowerCase()
                      );
                      if (found) mappedTraits.push(found);
                  });
                  if (mappedTraits.length > 0) updated.traits = mappedTraits;
              }
              
              setPalmon(updated);
              if (onSave) onSave(updated);
              alert("Stats Updated from Screenshot!");
          } catch (err) {
              alert("Could not read stats. Try a clearer image.");
          } finally {
              setIsScanning(false);
          }
      };
      reader.readAsDataURL(file);
      e.target.value = ''; // Reset
  };

  // --- TRAIT MANAGER LOGIC ---
  const openTraitManager = () => {
      if (!palmon) return;
      setTempTraits([...palmon.traits]);
      setIsTraitSelectorOpen(true);
      setSearchQuery('');
  };

  const handleTraitToggle = (trait: Trait) => {
      // Check if this exact trait (name + tier) is selected
      const existingIndex = tempTraits.findIndex(t => t.name === trait.name && t.tier === trait.tier);
      
      let newTraits = [...tempTraits];
      if (existingIndex >= 0) {
          // Remove if exists
          newTraits.splice(existingIndex, 1);
      } else {
          // Add if not exists, but check limit
          if (newTraits.length >= 4) return; // Strict limit
          newTraits.push(trait);
      }
      setTempTraits(newTraits);
  };
  
  const handleRemoveTempTrait = (index: number) => {
      const newTraits = [...tempTraits];
      newTraits.splice(index, 1);
      setTempTraits(newTraits);
  };

  const handleSaveTraits = () => {
      handleUpdateField('traits', tempTraits);
      setIsTraitSelectorOpen(false);
  };

  const filteredTraits = TRAITS_DATABASE.filter(t => {
      const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
  });

  const starCount = palmon ? Math.floor(palmon.starSegments / 5) : 0;
  const partialSegments = palmon ? palmon.starSegments % 5 : 0;

  // Mock Equipment for display based on screenshots
  const mockEquipment: { [key: string]: Equipment } = {
      weapon: { id: 'w1', name: 'Staff of Wonders', type: 'Weapon', level: 100, stars: 5, imageUrl: 'https://picsum.photos/seed/staff/100/100', stats: [] },
      armor: { id: 'a1', name: 'Energy Barrier', type: 'Armor', level: 79, stars: 3, imageUrl: 'https://picsum.photos/seed/barrier/100/100', stats: [] },
      accessory: { id: 'ac1', name: 'Wishing Amulet', type: 'Accessory', level: 63, stars: 3, imageUrl: 'https://picsum.photos/seed/amulet/100/100', stats: [] },
      helmet: { id: 'h1', name: 'Mask of Justice', type: 'Helmet', level: 55, stars: 2, imageUrl: 'https://picsum.photos/seed/mask/100/100', stats: [] }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Navigation Buttons (Outside Modal on Desktop) */}
      {onPrev && (
          <button 
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-[60] p-3 rounded-full bg-slate-800/80 text-white hover:bg-brand-500 hover:scale-110 transition-all shadow-xl hidden md:block"
            title="Previous (Left Arrow)"
          >
              <ChevronLeft size={32} />
          </button>
      )}
       {onNext && (
          <button 
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-[60] p-3 rounded-full bg-slate-800/80 text-white hover:bg-brand-500 hover:scale-110 transition-all shadow-xl hidden md:block"
            title="Next (Right Arrow)"
          >
              <ChevronRight size={32} />
          </button>
      )}

      <div className="bg-slate-900 w-full h-full md:max-w-[420px] md:h-[90vh] md:rounded-[2rem] border-0 md:border border-slate-700 overflow-hidden shadow-2xl flex flex-col relative text-white">
        
        {/* --- Background Effect --- */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-slate-900/50 to-slate-900 z-0 pointer-events-none"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0 pointer-events-none"></div>

        {/* --- Header --- */}
        <div className="relative z-20 pt-6 px-4 flex justify-between items-start">
            <div className="flex flex-col items-start gap-1">
                {/* Name Row */}
                <div className="flex items-center gap-2">
                    {/* Role Symbol (Replaced Element Icons) */}
                    <div className="relative group">
                        {species.role === 'Attacker' ? (
                            <Sword size={24} className="text-red-500 fill-current" />
                        ) : species.role === 'Defender' ? (
                            <Shield size={24} className="text-blue-500 fill-current" />
                        ) : (
                            <Plus size={24} className="text-emerald-500 fill-current" />
                        )}
                        
                        {/* Tooltip for Class Symbol (Detailed Stats) */}
                        <div className="absolute top-8 left-0 w-64 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-2xl z-50 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                             <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-1">
                                {species.role === 'Attacker' ? <Swords size={14} className="text-red-400" /> : <Shield size={14} className="text-blue-400" />}
                                <span className="font-bold text-white text-xs uppercase">{species.role} Class</span>
                            </div>
                            {species.role === 'Attacker' ? (
                                <>
                                    <p className="text-[10px] text-red-300 font-bold mb-1">Suited for Back Row</p>
                                    <ul className="text-[10px] text-slate-300 space-y-1">
                                        <li className="flex justify-between"><span>Final Attack Bonus:</span> <span className="text-emerald-400 font-bold">+20%</span></li>
                                        <li className="flex justify-between"><span>Final Dmg Dealt:</span> <span className="text-emerald-400 font-bold">+25%</span></li>
                                    </ul>
                                </>
                            ) : species.role === 'Defender' ? (
                                <>
                                    <p className="text-[10px] text-blue-300 font-bold mb-1">Suited for Front Row</p>
                                    <ul className="text-[10px] text-slate-300 space-y-1">
                                        <li className="flex justify-between"><span>Final HP Bonus:</span> <span className="text-emerald-400 font-bold">+20%</span></li>
                                        <li className="flex justify-between"><span>Final Dmg Resist:</span> <span className="text-emerald-400 font-bold">+15%</span></li>
                                    </ul>
                                </>
                            ) : (
                                <p className="text-[10px] text-slate-300">Provides utility and buffs to the squad.</p>
                            )}
                        </div>
                    </div>
                    
                    {palmon ? (
                        <input 
                            type="text" 
                            value={palmon.nickname}
                            onChange={(e) => setPalmon({ ...palmon, nickname: e.target.value })}
                            onBlur={(e) => handleBlurField('nickname', e.target.value)}
                            className="bg-transparent text-xl font-bold text-white tracking-tight border-b border-white/20 hover:border-white/50 focus:border-brand-500 focus:outline-none w-48 px-1"
                        />
                    ) : (
                        <h2 className="text-xl font-bold tracking-tight shadow-black drop-shadow-md">{species.name}</h2>
                    )}
                </div>

                {/* Icons Row (Under Name) */}
                <div className="flex items-center gap-1.5 mt-1">
                    {/* Element Badge */}
                    <div className="relative group">
                        <div className={`w-8 h-8 rounded-lg rotate-45 flex items-center justify-center shadow-lg border-2 border-slate-800 ${TYPE_COLORS[species.type[0]]} overflow-hidden`}>
                            <div className="-rotate-45">
                                {species.type[0] === 'Water' && <Droplet size={16} className="fill-current" />}
                                {species.type[0] === 'Fire' && <Flame size={16} className="fill-current" />}
                                {species.type[0] === 'Earth' && <Mountain size={16} className="fill-current" />}
                                {species.type[0] === 'Electric' && <Zap size={16} className="fill-current" />}
                            </div>
                        </div>
                        {/* Element Tooltip */}
                        <div className="absolute top-10 left-0 w-48 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-2xl z-50 hidden group-hover:block animate-in fade-in slide-in-from-top-2 pointer-events-none">
                            <p className="text-xs text-slate-300 leading-relaxed font-medium">
                                {species.type[0] === 'Water' && "Water type. Has an affinity for water and ice."}
                                {species.type[0] === 'Fire' && "Fire type. Has an affinity for fire and heat."}
                                {species.type[0] === 'Earth' && "Earth type. Has an affinity for nature and ground."}
                                {species.type[0] === 'Electric' && "Electric type. Has an affinity for lightning and energy."}
                            </p>
                        </div>
                    </div>

                    {/* Role Badge (The Crossed Swords/Shield Job Tag) - HIDDEN FOR SUPPORTERS AND MEOWDAME */}
                    {species.role !== 'Supporter' && species.id !== '114' && (
                        <div 
                            className="relative group cursor-help"
                            onMouseEnter={() => setShowRoleTooltip(true)}
                            onMouseLeave={() => setShowRoleTooltip(false)}
                            onClick={() => setShowRoleTooltip(!showRoleTooltip)}
                        >
                            <div className={`w-8 h-8 rounded-lg rotate-45 flex items-center justify-center shadow-lg border-2 border-slate-800 
                                ${species.role === 'Attacker' ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                                <div className="-rotate-45">
                                    {species.role === 'Attacker' ? <Swords size={16} className="fill-white" /> : <Shield size={16} />}
                                </div>
                            </div>

                            {/* Tooltip for Job Tag (Simplified) */}
                            {showRoleTooltip && (
                                <div className="absolute top-10 left-0 w-48 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                                        {species.role === 'Attacker' 
                                            ? "Palmon with this Job Tag are proficient in combat" 
                                            : "Palmon with this Job Tag specialize in protecting allies" 
                                        }
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Production/Job Tag (Water Bucket) */}
                     <div 
                        className="relative group cursor-help"
                        onMouseEnter={() => setShowProductionTooltip(true)}
                        onMouseLeave={() => setShowProductionTooltip(false)}
                        onClick={() => setShowProductionTooltip(!showProductionTooltip)}
                    >
                        <div className="w-8 h-8 rounded-lg rotate-45 bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-blue-400">
                            <div className="-rotate-45">
                                <PaintBucket size={14} className="fill-current" />
                            </div>
                        </div>

                        {/* Tooltip for Watering Job */}
                        {showProductionTooltip && (
                            <div className="absolute top-10 left-0 w-48 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                                    Palmon with this job Tag can be assigned to Watering Jobs
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex gap-4 items-center">
                 {/* Save Status */}
                 {isSaved && (
                     <div className="flex items-center gap-1 text-emerald-400 animate-in fade-in slide-in-from-right-2">
                         <CheckCircle2 size={16} />
                         <span className="text-[10px] font-bold uppercase">Saved</span>
                     </div>
                 )}
                 
                 {/* Scanner Button */}
                 {palmon && (
                    <div className="relative">
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isScanning}
                            className={`text-white drop-shadow-md cursor-pointer opacity-80 hover:opacity-100 hover:text-brand-400 ${isScanning ? 'animate-pulse' : ''}`} 
                            title="Scan Screenshot to Fill Stats"
                        >
                            {isScanning ? <Loader2 size={20} className="animate-spin" /> : <Camera size={20} />}
                        </button>
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleScanImage}
                        />
                    </div>
                 )}

                 {palmon && onDelete && (
                    <button onClick={handleDelete} className="text-white drop-shadow-md cursor-pointer opacity-80 hover:opacity-100 hover:text-red-400" title="Release Palmon">
                        <Trash2 size={20} />
                    </button>
                 )}
                 {palmon && (
                    <>
                        <button onClick={handleDuplicate} className="text-white drop-shadow-md cursor-pointer opacity-80 hover:opacity-100 hover:text-brand-400" title="Duplicate Palmon">
                            <Copy size={20} />
                        </button>
                        <Share2 size={20} className="text-white drop-shadow-md cursor-pointer opacity-80 hover:opacity-100" />
                    </>
                 )}
                 <button onClick={onClose} className="ml-2 bg-black/20 p-1 rounded-full hover:bg-black/40">
                    <X size={20} />
                 </button>
            </div>
        </div>
        
        {/* Mobile Navigation Controls (Overlay) */}
        <div className="md:hidden absolute top-1/2 w-full flex justify-between px-2 z-40 pointer-events-none">
            {onPrev && (
                <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="bg-black/40 p-2 rounded-full text-white pointer-events-auto backdrop-blur-sm">
                    <ChevronLeft size={24} />
                </button>
            )}
             {onNext && (
                <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="bg-black/40 p-2 rounded-full text-white pointer-events-auto backdrop-blur-sm">
                    <ChevronRight size={24} />
                </button>
            )}
        </div>

        {/* --- Main Content Area --- */}
        <div className="relative flex-1 z-10 flex flex-col overflow-y-auto custom-scrollbar">
            
            {activeTab === 'attributes' && (
                <>
                {/* Center: Character Image */}
                <div className="absolute inset-0 top-12 bottom-48 flex items-center justify-center pointer-events-none">
                    <img 
                        src={species.imageUrl} 
                        alt={species.name} 
                        className="h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                    />
                </div>

                {/* Left: Traits Column */}
                <div className="absolute top-20 left-4 flex flex-col gap-3 w-40 z-20">
                    {palmon ? (
                        <>
                             {palmon.traits.map((trait, idx) => (
                                <div 
                                    key={idx}
                                    onClick={openTraitManager}
                                    className="flex items-center bg-black/60 backdrop-blur-md rounded-full border border-white/5 cursor-pointer hover:bg-black/80 transition-all overflow-hidden group shadow-lg"
                                >
                                    <div className={`w-8 h-8 flex items-center justify-center font-black text-xs shrink-0 ${TRAIT_TIER_COLORS[trait.tier]}`}>
                                        {trait.tier}
                                    </div>
                                    <span className="text-xs font-bold px-3 text-white truncate group-hover:text-brand-300 transition-colors">
                                        {trait.name}
                                    </span>
                                </div>
                            ))}
                            {[...Array(4 - palmon.traits.length)].map((_, i) => (
                                <button
                                    key={`empty-${i}`}
                                    onClick={openTraitManager}
                                    className="w-8 h-8 rounded-full bg-black/40 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:bg-brand-500 hover:border-brand-300 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
                                >
                                    <Plus size={16} />
                                </button>
                            ))}
                        </>
                    ) : (
                         /* Reference View Traits Info */
                         <div className="bg-black/40 p-3 rounded-xl border border-white/10 backdrop-blur-sm">
                             <p className="text-[10px] text-slate-300">Base Traits vary upon capture. Add to collection to customize.</p>
                         </div>
                    )}
                    
                    {/* Evolution Actions */}
                    {evoFrom && (
                        <div 
                            onClick={() => handleEvolutionAction(evoFrom)}
                            className={`mt-4 p-2 rounded-xl border flex items-center gap-2 backdrop-blur-md animate-in fade-in slide-in-from-left-2 shadow-lg cursor-pointer transition-all group
                                ${palmon ? 'bg-red-900/40 border-red-500/30 hover:bg-red-900/60 hover:border-red-400' : 'bg-black/60 border-white/10 hover:border-brand-500 hover:bg-black/80'}
                            `}
                        >
                             <div className="relative">
                                <img src={evoFrom.imageUrl} alt={evoFrom.name} className="w-8 h-8 rounded-md object-cover border border-slate-600 group-hover:border-white" />
                                {palmon && <div className="absolute -bottom-1 -right-1 bg-red-500 rounded-full p-0.5"><ArrowDown size={8} /></div>}
                             </div>
                             <div className="flex flex-col">
                                 <span className="text-[8px] uppercase font-bold text-slate-400 leading-none">
                                     {palmon ? "Devolve To" : "Evolves From"}
                                 </span>
                                 <span className="text-[10px] font-bold text-white group-hover:text-white">{evoFrom.name}</span>
                             </div>
                        </div>
                    )}
                     {evoTo && (
                        <div 
                            onClick={() => handleEvolutionAction(evoTo)}
                            className={`mt-4 p-2 rounded-xl border flex items-center gap-2 backdrop-blur-md animate-in fade-in slide-in-from-left-2 shadow-lg cursor-pointer transition-all group
                                ${palmon ? 'bg-emerald-900/40 border-emerald-500/30 hover:bg-emerald-900/60 hover:border-emerald-400' : 'bg-black/60 border-white/10 hover:border-brand-500 hover:bg-black/80'}
                            `}
                        >
                             <div className="relative">
                                <img src={evoTo.imageUrl} alt={evoTo.name} className="w-8 h-8 rounded-md object-cover border border-slate-600 group-hover:border-white" />
                                {palmon && <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-0.5"><ArrowUp size={8} /></div>}
                             </div>
                             <div className="flex flex-col">
                                 <span className="text-[8px] uppercase font-bold text-slate-400 leading-none">
                                     {palmon ? "Evolve Into" : "Evolves To"}
                                 </span>
                                 <span className="text-[10px] font-bold text-white group-hover:text-white">{evoTo.name}</span>
                             </div>
                        </div>
                    )}

                </div>

                {/* Right: Actions Column */}
                <div className="absolute top-20 right-4 flex flex-col gap-4 z-20 items-center">
                     {palmon ? (
                         <>
                            {/* Star Level Badge (Interactive) */}
                            <div className="mt-0 relative w-16 flex flex-col items-center group">
                                <div className="flex w-full justify-between mb-1 opacity-50 hover:opacity-100 transition-opacity">
                                    <button onClick={() => adjustSegments(1)} className="p-0.5 bg-slate-800 rounded hover:bg-brand-500 text-white"><ChevronUp size={12} /></button>
                                    <button onClick={() => adjustSegments(-1)} className="p-0.5 bg-slate-800 rounded hover:bg-brand-500 text-white"><ChevronDown size={12} /></button>
                                </div>
                                <div className="relative w-12 h-12 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform" onClick={() => adjustSegments(5)}>
                                    <Star size={48} className="text-orange-500 fill-orange-500 absolute drop-shadow-lg" />
                                    <Star size={32} className="text-yellow-300 fill-yellow-300 absolute" />
                                    <span className="relative z-10 font-black text-black text-lg">{starCount}</span>
                                </div>
                                <div className="mt-1 text-[9px] font-bold bg-black/60 px-1.5 py-0.5 rounded text-yellow-300">
                                    {partialSegments}/5
                                </div>
                            </div>

                         </>
                     ) : (
                         /* Reference Mode - Add Button */
                         <button 
                            onClick={handleAddToCollection}
                            className="flex flex-col items-center gap-1 group"
                         >
                             <div className="w-12 h-12 rounded-full bg-brand-500 hover:bg-brand-400 text-white shadow-[0_0_15px_rgba(14,165,233,0.5)] flex items-center justify-center transition-all group-active:scale-95 border-2 border-white/20">
                                <Plus size={24} strokeWidth={3} />
                             </div>
                             <span className="text-[10px] font-bold bg-black/60 px-2 py-0.5 rounded-full text-white">Add</span>
                         </button>
                     )}
                </div>
                
                {/* Bottom Overlay Info */}
                <div className="mt-auto px-4 pb-4 z-20 w-full">
                    
                    {/* Rarity & CP Row */}
                    <div className="flex items-end justify-between mb-2">
                         <span className={`text-5xl font-black italic tracking-tighter ${RARITY_COLORS[species.rarity]} drop-shadow-xl`}>
                            {species.rarity}
                         </span>
                         <div className="flex items-center gap-2 mb-1">
                             {palmon && (
                                 <button 
                                    onClick={handleAutoCalcCP}
                                    className="p-1.5 bg-yellow-400/20 hover:bg-yellow-400/40 rounded-lg text-yellow-200"
                                    title="Auto-Calculate CP"
                                 >
                                     <Calculator size={16} />
                                 </button>
                             )}
                             <div className="text-yellow-400 drop-shadow-md">
                                 <Swords size={24} className="fill-yellow-400" />
                             </div>
                             {palmon ? (
                                <input 
                                    type="text"
                                    className="w-32 bg-transparent text-2xl font-black text-yellow-100 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-mono tracking-tight focus:outline-none focus:border-b focus:border-yellow-400 text-right"
                                    value={displayCP?.toLocaleString() ?? 0}
                                    onChange={(e) => handleUpdateCP(e.target.value)}
                                />
                             ) : (
                                <span className="text-2xl font-black text-yellow-100 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-mono tracking-tight">
                                    {displayCP.toLocaleString()}
                                </span>
                             )}
                         </div>
                    </div>

                    {/* Stars Row (Interactive) */}
                    <div className="flex justify-center items-center gap-1 mb-3">
                         {[...Array(5)].map((_, i) => {
                            const isFull = i < starCount;
                            const isCurrent = i === starCount && partialSegments > 0;
                            return (
                                <Star 
                                key={i} 
                                onClick={() => handleStarClick(i)}
                                size={24} 
                                className={`${
                                    isFull ? 'fill-yellow-400 text-yellow-400' : 
                                    isCurrent ? 'fill-transparent text-yellow-400' : 
                                    'fill-transparent text-slate-500'
                                } drop-shadow-md ${palmon ? 'cursor-pointer hover:scale-110 transition-transform' : 'opacity-50'}`} 
                                />
                            );
                         })}
                         {palmon && (
                             <button onClick={() => adjustSegments(1)} className="ml-2 bg-blue-600 hover:bg-blue-500 text-white rounded p-1 shadow-lg border border-blue-400">
                                <ArrowUpCircle size={20} />
                             </button>
                         )}
                    </div>

                    {/* Blue Stats Bar (Editable) */}
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg border border-blue-700/50 p-2 flex items-center justify-between shadow-lg relative overflow-hidden">
                        {/* Gloss effect */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 pointer-events-none"></div>
                        
                        <div className="bg-blue-700/50 px-1 py-1 rounded text-center w-20 border border-blue-600 flex items-center justify-center">
                             {palmon ? (
                                 <div className="flex items-center gap-1">
                                     <button onClick={() => adjustLevel(-1)} className="p-0.5 text-blue-300 hover:text-white"><Minus size={10} /></button>
                                     <div className="flex flex-col items-center">
                                         <span className="text-[8px] text-blue-300 uppercase font-bold leading-none">Lvl</span>
                                         <input 
                                            type="number"
                                            className="w-8 bg-transparent text-center text-lg font-black text-white focus:outline-none focus:bg-blue-800/50 rounded p-0 leading-none"
                                            value={palmon.level}
                                            onChange={(e) => handleUpdateField('level', parseInt(e.target.value) || 1)}
                                         />
                                     </div>
                                     <button onClick={() => adjustLevel(1)} className="p-0.5 text-blue-300 hover:text-white"><Plus size={10} /></button>
                                 </div>
                             ) : (
                                 <div>
                                    <div className="text-[10px] text-blue-300 uppercase font-bold">Lvl</div>
                                    <div className="text-xl font-black text-white">1</div>
                                 </div>
                             )}
                        </div>
                        
                        <div className="h-8 w-px bg-blue-600/50 mx-1"></div>

                        <div className="flex-1 flex justify-around text-center gap-2">
                            <div className="flex flex-col items-center">
                                <div className="text-[10px] text-blue-300 uppercase font-bold">Attack</div>
                                {palmon ? (
                                    <input 
                                        className="w-20 bg-transparent text-center text-sm font-bold text-white focus:outline-none border-b border-white/20 focus:border-white transition-colors"
                                        value={palmon.stats.attack.toLocaleString()}
                                        onChange={(e) => handleUpdateStat('attack', e.target.value)}
                                    />
                                ) : (
                                    <div className="text-sm font-bold text-white">{displayStats.attack.toLocaleString()}</div>
                                )}
                            </div>
                            <div className="h-8 w-px bg-blue-600/50"></div>
                            <div className="flex flex-col items-center">
                                <div className="text-[10px] text-blue-300 uppercase font-bold">Defense</div>
                                 {palmon ? (
                                    <input 
                                        className="w-20 bg-transparent text-center text-sm font-bold text-white focus:outline-none border-b border-white/20 focus:border-white transition-colors"
                                        value={palmon.stats.defense.toLocaleString()}
                                        onChange={(e) => handleUpdateStat('defense', e.target.value)}
                                    />
                                ) : (
                                    <div className="text-sm font-bold text-white">{displayStats.defense.toLocaleString()}</div>
                                )}
                            </div>
                            <div className="h-8 w-px bg-blue-600/50"></div>
                            <div className="flex flex-col items-center">
                                <div className="text-[10px] text-blue-300 uppercase font-bold">HP</div>
                                 {palmon ? (
                                    <input 
                                        className="w-24 bg-transparent text-center text-sm font-bold text-white focus:outline-none border-b border-white/20 focus:border-white transition-colors"
                                        value={palmon.stats.hp.toLocaleString()}
                                        onChange={(e) => handleUpdateStat('hp', e.target.value)}
                                    />
                                ) : (
                                    <div className="text-sm font-bold text-white">{displayStats.hp.toLocaleString()}</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                </>
            )}

            {activeTab === 'skills' && (
                <div className="p-4 space-y-4">
                    <h3 className="text-lg font-bold text-white border-b border-white/10 pb-2">Skills & Abilities</h3>
                    
                    {species.skills && species.skills.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            {species.skills.map((skill, index) => (
                                <div key={index} className="bg-slate-800/80 rounded-xl p-3 border border-slate-700 flex gap-3">
                                    <div className="w-14 h-14 bg-black/50 rounded-lg shrink-0 overflow-hidden relative border border-slate-600">
                                        {skill.imageUrl ? (
                                            <img src={skill.imageUrl} alt={skill.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-500">
                                                <Zap size={20} />
                                            </div>
                                        )}
                                        <div className="absolute bottom-0 right-0 bg-slate-900 text-[10px] px-1 font-bold text-white">
                                            {palmon ? (palmon.skillLevels?.[skill.id] || 1) : 1}
                                        </div>
                                    </div>
                                    
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-brand-300 text-sm">{skill.name}</h4>
                                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                                skill.type === 'Active' ? 'bg-blue-900 text-blue-300' :
                                                skill.type === 'Passive' ? 'bg-green-900 text-green-300' :
                                                'bg-purple-900 text-purple-300'
                                            }`}>
                                                {skill.type}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">{skill.description}</p>
                                        
                                        {skill.ascensionEffects && (
                                            <div className="mt-2 space-y-1">
                                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Ascension Effects</div>
                                                {skill.ascensionEffects.map((effect, idx) => (
                                                    <div key={idx} className="flex items-center gap-2 text-[10px] text-emerald-400">
                                                        <Star size={8} className="fill-yellow-500 text-yellow-500" />
                                                        <span>{effect}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-slate-500 py-8">
                            No skill data available for this species.
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'equipment' && (
                <div className="p-4 flex flex-col h-full animate-in fade-in slide-in-from-right-2">
                     <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4 mb-4 flex justify-between items-center">
                         <span>Equipment</span>
                         {palmon && (
                            <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400 font-mono">
                                Total Bonus: +{(palmon.equipment ? 229600 : 0).toLocaleString()} Power
                            </span>
                         )}
                     </h3>
                     
                     <div className="flex-1 flex flex-col items-center justify-center gap-4">
                        <div className="grid grid-cols-4 gap-3 w-full">
                            {['weapon', 'armor', 'accessory', 'helmet'].map((slot) => {
                                // Use mockup if no real data is present yet
                                const eq = palmon?.equipment?.[slot as keyof typeof palmon.equipment] || mockEquipment[slot];
                                
                                return (
                                    <div key={slot} className="flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className={`
                                            relative w-20 h-20 rounded-xl border-2 flex items-center justify-center overflow-hidden transition-all shadow-lg
                                            ${eq 
                                                ? 'bg-slate-800 border-brand-500/50 hover:border-brand-400 hover:shadow-brand-500/20' 
                                                : 'bg-black/20 border-slate-700 border-dashed hover:border-slate-500'
                                            }
                                        `}>
                                            {eq ? (
                                                <>
                                                    <img src={eq.imageUrl} alt={eq.name} className="w-full h-full object-cover" />
                                                    <div className="absolute top-0 right-0 bg-black/60 text-[9px] font-bold px-1 text-white rounded-bl-lg">+{eq.level}</div>
                                                    <div className="absolute bottom-0 w-full flex justify-center gap-[1px] bg-black/40 py-0.5">
                                                        {[...Array(eq.stars)].map((_,i) => <Star key={i} size={8} className="fill-yellow-400 text-yellow-400" />)}
                                                    </div>
                                                </>
                                            ) : (
                                                <Shirt className="text-slate-600 opacity-50" size={24} />
                                            )}
                                        </div>
                                        <div className="text-[9px] font-bold text-slate-300 text-center truncate w-20">
                                            {eq ? eq.name : slot.toUpperCase()}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                     </div>

                     <div className="mt-auto grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                         <button className="py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold transition-colors shadow-lg">
                             Remove All
                         </button>
                         <button className="py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors shadow-lg">
                             Equip All
                         </button>
                     </div>
                </div>
            )}
        </div>

        {/* --- Footer Tabs --- */}
        <div className="bg-slate-900 border-t border-slate-800 p-2 flex justify-around items-center z-20">
             <button className="p-2 text-slate-500 hover:text-white flex flex-col items-center gap-1" onClick={onClose}>
                 <div className="bg-slate-800 p-2 rounded-lg">
                    <ArrowUpCircle className="-rotate-90" size={20} />
                 </div>
             </button>
             <button 
                onClick={() => setActiveTab('equipment')}
                className={`flex flex-col items-center gap-1 ${activeTab === 'equipment' ? 'text-white' : 'text-slate-500'}`}
             >
                 <Hammer size={24} className={activeTab === 'equipment' ? 'fill-white/20' : ''} />
                 <span className="text-[10px] font-bold">Equipment</span>
                 {activeTab === 'equipment' && <div className="absolute -top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></div>}
             </button>
             <button 
                onClick={() => setActiveTab('skills')}
                className={`flex flex-col items-center gap-1 ${activeTab === 'skills' ? 'text-white' : 'text-slate-500'}`}
             >
                 <Sparkles size={24} className={activeTab === 'skills' ? 'fill-white/20' : ''} />
                 <span className="text-[10px] font-bold">Skills</span>
                 {activeTab === 'skills' && <div className="absolute -top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></div>}
             </button>
             <button 
                onClick={() => setActiveTab('attributes')}
                className={`relative flex flex-col items-center gap-1 ${activeTab === 'attributes' ? 'text-white' : 'text-slate-500'}`}
             >
                 <div className={`p-1 rounded-lg ${activeTab === 'attributes' ? 'bg-slate-800 shadow-[0_0_10px_rgba(255,255,255,0.1)]' : ''}`}>
                    <Folder size={24} className={activeTab === 'attributes' ? 'fill-white' : 'fill-slate-500'} />
                 </div>
                 <span className="text-[10px] font-bold">Attributes</span>
                 {activeTab === 'attributes' && <div className="absolute -top-1 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></div>}
             </button>
        </div>

        {/* --- Trait Selector Overlay --- */}
        {isTraitSelectorOpen && palmon && (
            <div className="absolute inset-0 bg-slate-900 z-50 flex flex-col animate-in slide-in-from-bottom duration-300">
                <div className="p-4 border-b border-slate-700 flex gap-4 items-center bg-slate-800 shadow-lg">
                        <div className="flex-1">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <Edit2 size={18} /> Manage Traits ({tempTraits.length}/4)
                            </h3>
                        </div>
                    <button onClick={() => setIsTraitSelectorOpen(false)} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700">
                        <X size={20} />
                    </button>
                </div>
                
                {/* Equipped Section */}
                <div className="p-4 bg-slate-800/50 border-b border-slate-700">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Equipped Traits</h4>
                    <div className="flex gap-2">
                         {tempTraits.map((trait, idx) => (
                             <button
                                key={`equipped-${idx}`}
                                onClick={() => handleRemoveTempTrait(idx)}
                                className="relative group w-12 h-12 bg-slate-800 border border-slate-600 rounded-xl flex items-center justify-center hover:border-red-500 transition-colors"
                             >
                                 <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${TRAIT_TIER_COLORS[trait.tier]}`}>
                                     {trait.tier}
                                 </div>
                                 <div className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                     <X size={10} />
                                 </div>
                             </button>
                         ))}
                         {[...Array(4 - tempTraits.length)].map((_, i) => (
                             <div key={`empty-${i}`} className="w-12 h-12 bg-slate-900/50 border border-slate-700 border-dashed rounded-xl flex items-center justify-center text-slate-600">
                                 <Plus size={16} />
                             </div>
                         ))}
                    </div>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-slate-700 bg-slate-800/30 space-y-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input 
                            autoFocus
                            type="text"
                            placeholder="Search traits..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-600 text-white text-sm rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none"
                        />
                    </div>
                </div>

                {/* Trait List */}
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 gap-2 custom-scrollbar bg-slate-900">
                    {filteredTraits.map((trait, idx) => {
                            // Check if this exact trait (name + tier) is selected in tempTraits
                            const isSelected = tempTraits.some(t => t.name === trait.name && t.tier === trait.tier);
                            // Disabled if not selected AND limit reached
                            const isDisabled = !isSelected && tempTraits.length >= 4;
                            
                            return (
                                <button
                                    key={`${trait.name}-${idx}`}
                                    disabled={isDisabled}
                                    onClick={() => handleTraitToggle(trait)}
                                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                                        isSelected ? 'bg-brand-900/20 border-brand-500/50' :
                                        isDisabled ? 'bg-slate-900 opacity-40 cursor-not-allowed border-slate-800' : 'bg-slate-800 border-slate-700 hover:border-brand-500'
                                    }`}
                                >
                                    <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-black ${TRAIT_TIER_COLORS[trait.tier]}`}>
                                        {trait.tier}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm font-bold ${isSelected ? 'text-brand-400' : 'text-slate-200'}`}>{trait.name}</p>
                                        <p className="text-xs text-slate-500 truncate">{trait.description}</p>
                                    </div>
                                    {isSelected ? <CheckCircle2 size={20} className="text-brand-400 fill-brand-400/20" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-600" />}
                                </button>
                            );
                        })}
                </div>
                
                {/* Action Footer */}
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                     <button 
                        onClick={handleSaveTraits}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2"
                     >
                         <Save size={18} /> Save Changes
                     </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
