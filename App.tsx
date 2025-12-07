
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { BookOpen, Search, Shield, Zap, ScrollText, Swords, Plus, CheckSquare, Square, Trash2, LayoutGrid, X, Info, CheckCircle2, AlertCircle, Download, Upload, Settings, Save, RefreshCw, Cloud, Users, UserPlus, Trophy, Flame, Droplet, Mountain, ChevronRight, WifiOff, Wifi, GripHorizontal, ArrowLeftRight, MonitorDown, Smartphone, Share, Camera, Loader2, Play, Square as SquareIcon } from 'lucide-react';
import { PALMON_SPECIES, TRAITS_DATABASE, TYPE_COLORS, RARITY_COLORS, TRAIT_TIER_COLORS } from './constants';
import { PalmonSpecies, PalmonType, OwnedPalmon, Squad, Trait, ScanResult } from './types';
import { PalmonCard } from './components/PalmonCard';
import { PalmonDetailModal } from './components/PalmonDetailModal';
import { CollapsibleSection } from './components/Layout.tsx';
import { ScanPreviewModal } from './components/ScanPreviewModal';
import { ScanResultsModal } from './components/ScanResultsModal';
import { parsePalmonStatsFromImage } from './services/geminiService';

// --- Toast Notification System ---
interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

const ToastContainer: React.FC<{ toasts: Toast[], removeToast: (id: number) => void }> = ({ toasts, removeToast }) => (
  <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
    {toasts.map(toast => (
      <div 
        key={toast.id} 
        className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl transform transition-all animate-in slide-in-from-right-5 fade-in ${
          toast.type === 'success' ? 'bg-emerald-600 text-white' : 
          toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-700 text-white'
        }`}
      >
        {toast.type === 'success' && <CheckCircle2 size={18} />}
        {toast.type === 'error' && <AlertCircle size={18} />}
        {toast.type === 'info' && <Info size={18} />}
        <span className="text-sm font-bold">{toast.message}</span>
        <button onClick={() => removeToast(toast.id)} className="ml-2 opacity-50 hover:opacity-100">
          <X size={14} />
        </button>
      </div>
    ))}
  </div>
);

// --- Custom Confirmation Modal ---
const ConfirmModal: React.FC<{ 
  isOpen: boolean; 
  title: string; 
  message: string; 
  onConfirm: () => void; 
  onCancel: () => void; 
}> = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl w-full max-w-sm shadow-2xl transform scale-100">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-4 py-2 text-slate-300 hover:text-white font-bold transition-colors">Cancel</button>
          <button onClick={onConfirm} className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold shadow-lg transition-transform active:scale-95">Confirm</button>
        </div>
      </div>
    </div>
  );
};

// --- Data Management Modal (Restored) ---
const DataManagementModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
}> = ({ isOpen, onClose, onExport, onImport, onReset }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
       <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900">
             <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Settings className="text-brand-400" /> Data Management
             </h3>
             <button onClick={onClose}><X className="text-slate-400 hover:text-white" /></button>
          </div>
          
          <div className="p-6 space-y-6">
              {/* Export Section */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-3 mb-2">
                      <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400"><Download size={20} /></div>
                      <div>
                          <h4 className="font-bold text-white">Export Master Copy</h4>
                          <p className="text-xs text-slate-400">Save backup to your device</p>
                      </div>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mb-3 flex gap-2 items-start">
                      <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-amber-200 leading-tight">
                         <strong>REMINDER:</strong> Always export before applying new app updates! This file is your hard backup.
                      </p>
                  </div>
                  <button onClick={onExport} className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-sm shadow-lg transition-colors">
                      Download JSON
                  </button>
              </div>

              {/* Import Section */}
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-3 mb-3">
                      <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400"><Upload size={20} /></div>
                      <div>
                          <h4 className="font-bold text-white">Import Master Copy</h4>
                          <p className="text-xs text-slate-400">Restore from backup file</p>
                      </div>
                  </div>
                  <label className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold text-sm shadow-lg transition-colors cursor-pointer text-center block">
                      Select File
                      <input type="file" accept=".json" onChange={onImport} className="hidden" />
                  </label>
              </div>

              {/* Reset Section */}
              <div className="border-t border-slate-800 pt-6">
                  <button onClick={onReset} className="w-full py-3 border border-red-900/50 text-red-500 hover:bg-red-900/20 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                      <Trash2 size={16} /> Factory Reset App
                  </button>
              </div>
          </div>
       </div>
    </div>
  );
};

// --- Species Picker Modal (New for Intuitive Add) ---
const SpeciesPickerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSelect: (species: PalmonSpecies) => void;
  ownedCounts: Record<string, number>;
}> = ({ isOpen, onClose, onSelect, ownedCounts }) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  if (!isOpen) return null;

  const filtered = PALMON_SPECIES.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'All' || p.type.includes(filterType as PalmonType);
    return matchesSearch && matchesType;
  });

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in">
       <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative">
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur z-10">
             <div>
                <h3 className="font-black text-2xl text-white flex items-center gap-2">
                   <Plus className="text-brand-400" /> Register New Palmon
                </h3>
                <p className="text-slate-400 text-sm">Select a species to add to your collection</p>
             </div>
             <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors"><X className="text-slate-400 hover:text-white" /></button>
          </div>
          
          {/* Controls */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex flex-col md:flex-row gap-4 z-10">
             <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Search species..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  autoFocus
                  className="w-full bg-slate-800 text-white pl-10 pr-4 py-3 rounded-xl border border-slate-700 focus:border-brand-500 outline-none"
                />
             </div>
             <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {['All', 'Fire', 'Water', 'Earth', 'Electric'].map(type => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all whitespace-nowrap ${
                        filterType === type 
                            ? 'bg-slate-700 border-slate-500 text-white shadow-md' 
                            : 'bg-slate-800 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                        }`}
                    >
                    {type}
                    </button>
                ))}
             </div>
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 custom-scrollbar bg-slate-950">
             {filtered.map(species => {
                 const count = ownedCounts[species.id] || 0;
                 return (
                   <button 
                     key={species.id}
                     onClick={() => onSelect(species)}
                     className="relative group h-40 rounded-xl border border-slate-800 bg-slate-900 hover:border-brand-500 overflow-hidden transition-all hover:shadow-brand-500/20 hover:scale-[1.02] text-left"
                   >
                      <img 
                        src={species.imageUrl} 
                        alt={species.name} 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500" 
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                      {/* Fallback Gradient if image fails */}
                      <div className={`absolute inset-0 opacity-40 ${TYPE_COLORS[species.type[0]].replace('text-white', '')} mix-blend-multiply`}></div>

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                      
                      {/* Count Badge */}
                      {count > 0 && (
                          <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-lg z-10">
                              Owned: {count}
                          </div>
                      )}
                      
                      {/* Rarity */}
                      <div className="absolute top-2 right-2 z-10">
                         <span className={`text-xs font-black italic tracking-tighter ${RARITY_COLORS[species.rarity]} drop-shadow-md`}>
                            {species.rarity}
                         </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 z-10">
                         <div className="font-bold text-white text-sm truncate">{species.name}</div>
                         <div className="flex items-center gap-2 mt-1">
                             <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold ${TYPE_COLORS[species.type[0]]} shadow-sm`}>
                                 {species.type[0] === 'Fire' && <Flame size={8} className="fill-current" />}
                                 {species.type[0] === 'Water' && <Droplet size={8} className="fill-current" />}
                                 {species.type[0] === 'Earth' && <Mountain size={8} className="fill-current" />}
                                 {species.type[0] === 'Electric' && <Zap size={8} className="fill-current" />}
                                 <span>{species.type[0]}</span>
                             </div>
                         </div>
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-brand-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Plus className="text-white drop-shadow-md" size={32} />
                      </div>
                   </button>
                 );
             })}
          </div>
       </div>
    </div>
  );
};

// --- Roster Selection Modal for Squads ---
const RosterSelectionModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  collection: OwnedPalmon[];
  onSelect: (palmonId: string) => void;
  unavailableIds: string[]; // IDs already in squad
}> = ({ isOpen, onClose, collection, onSelect, unavailableIds }) => {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filtered = collection.filter(p => 
    !unavailableIds.includes(p.id) &&
    (p.nickname.toLowerCase().includes(search.toLowerCase()) || 
     PALMON_SPECIES.find(s => s.id === p.speciesId)?.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
       <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800">
             <h3 className="font-bold text-white text-lg">Select Palmon for Squad</h3>
             <button onClick={onClose}><X className="text-slate-400 hover:text-white" /></button>
          </div>
          
          <div className="p-4 bg-slate-900 border-b border-slate-800">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Search collection..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-slate-800 text-white pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:border-brand-500 outline-none"
                />
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 custom-scrollbar">
             {filtered.length === 0 ? (
               <div className="col-span-full text-center text-slate-500 py-10">No available Palmon found.</div>
             ) : (
               filtered.map(palmon => {
                 const species = PALMON_SPECIES.find(s => s.id === palmon.speciesId);
                 return (
                   <button 
                     key={palmon.id}
                     onClick={() => onSelect(palmon.id)}
                     className="flex items-center gap-3 p-2 rounded-xl bg-slate-800 border border-slate-700 hover:border-brand-500 hover:bg-slate-750 transition-all text-left group"
                   >
                      <img src={species?.imageUrl} className="w-12 h-12 rounded-lg object-cover bg-slate-900" alt="" onError={(e) => (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=?'} />
                      <div className="min-w-0 flex-1">
                         <div className="font-bold text-white truncate group-hover:text-brand-300">{palmon.nickname}</div>
                         <div className="text-xs text-slate-400">Lvl {palmon.level} • CP {palmon.cp.toLocaleString()}</div>
                      </div>
                      
                      {/* Role Icon */}
                      {species && (
                          <div className="bg-slate-900/50 p-1.5 rounded-lg border border-slate-600/50">
                             {species.role === 'Attacker' ? <Swords size={14} className="text-red-400" /> : 
                              species.role === 'Defender' ? <Shield size={14} className="text-blue-400" /> : 
                              <Plus size={14} className="text-emerald-400" />}
                          </div>
                      )}
                   </button>
                 );
               })
             )}
          </div>
       </div>
    </div>
  );
};

// --- Squad Slot Component ---
const SquadSlot: React.FC<{
  position: number;
  palmonId: string | null;
  collection: OwnedPalmon[];
  onClick: () => void;
  onRemove?: () => void;
}> = ({ position, palmonId, collection, onClick, onRemove }) => {
  const palmon = collection.find(p => p.id === palmonId);
  const species = palmon ? PALMON_SPECIES.find(s => s.id === palmon.speciesId) : null;
  const isBackRow = position < 4;

  const getTypeIcon = (type: PalmonType) => {
      switch(type) {
          case PalmonType.FIRE: return <Flame size={10} className="fill-current" />;
          case PalmonType.WATER: return <Droplet size={10} className="fill-current" />;
          case PalmonType.EARTH: return <Mountain size={10} className="fill-current" />;
          case PalmonType.ELECTRIC: return <Zap size={10} className="fill-current" />;
          default: return <Zap size={10} />;
      }
  };

  return (
    <div 
      onClick={onClick}
      className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-visible group
        ${palmon 
          ? 'bg-slate-800 border-slate-600 hover:border-brand-500 shadow-lg' 
          : 'bg-slate-900/50 border-slate-700 hover:bg-slate-800 hover:border-slate-500'
        }
        h-32 w-full
      `}
    >
      {palmon && species ? (
        <>
           {onRemove && (
               <button 
                onClick={(e) => { e.stopPropagation(); onRemove(); }}
                className="absolute -top-2 -right-2 z-50 bg-red-600 hover:bg-red-500 text-white rounded-full p-1 shadow-md border border-slate-900 transition-transform hover:scale-110"
                title="Remove from Squad"
               >
                   <X size={14} />
               </button>
           )}
        
           <img 
            src={species.imageUrl} 
            alt={palmon.nickname} 
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity rounded-xl"
            onError={(e) => (e.target as HTMLImageElement).style.display = 'none'} 
           />
           <div className={`absolute inset-0 opacity-30 rounded-xl ${TYPE_COLORS[species.type[0]].replace('text-white', '')} mix-blend-multiply`}></div>
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-90 rounded-xl"></div>
           
           <div className="absolute top-2 left-2 z-10">
              <span className={`flex items-center gap-1 text-[10px] font-black px-1.5 py-0.5 rounded text-white ${TYPE_COLORS[species.type[0]]}`}>
                  {getTypeIcon(species.type[0])}
                  {species.type[0]}
              </span>
           </div>
           
           {/* Role Icon */}
           <div className="absolute top-2 right-2 z-10 bg-black/40 p-1 rounded-lg backdrop-blur-sm">
                {species.role === 'Attacker' ? <Swords size={12} className="text-red-400" /> : 
                 species.role === 'Defender' ? <Shield size={12} className="text-blue-400" /> : 
                 <Plus size={12} className="text-emerald-400" />}
           </div>

           <div className="absolute bottom-2 left-2 right-2 z-10">
              <div className="text-xs font-bold text-white truncate">{palmon.nickname}</div>
              <div className="text-[10px] text-slate-300 font-mono">CP {palmon.cp.toLocaleString()}</div>
           </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-slate-600">
           {isBackRow ? <Swords size={20} className="mb-1" /> : <Shield size={20} className="mb-1" />}
           <span className="text-[10px] font-bold uppercase">{isBackRow ? 'Back' : 'Front'}</span>
        </div>
      )}
    </div>
  );
};

// --- App Component ---
export default function App() {
  const [view, setView] = useState<'collection' | 'species' | 'traits' | 'squads'>('collection');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Lazy State Initialization
  const [myCollection, setMyCollection] = useState<OwnedPalmon[]>(() => {
      const saved = localStorage.getItem('paltracker-collection-v3');
      return saved ? JSON.parse(saved) : [];
  });
  
  const [squads, setSquads] = useState<Squad[]>(() => {
     const saved = localStorage.getItem('paltracker-squads-v2');
     return saved ? JSON.parse(saved) : [
         { id: 1, name: 'Squad 1', positions: Array(7).fill(null) },
         { id: 2, name: 'Squad 2', positions: Array(7).fill(null) },
         { id: 3, name: 'Squad 3', positions: Array(7).fill(null) },
         { id: 4, name: 'Squad 4', positions: Array(7).fill(null) }
     ];
  });

  const [checkedTraits, setCheckedTraits] = useState<string[]>(() => {
      const saved = localStorage.getItem('paltracker-checked-traits');
      return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [viewingSpecies, setViewingSpecies] = useState<PalmonSpecies | null>(null);
  const [editingPalmon, setEditingPalmon] = useState<OwnedPalmon | undefined>(undefined);
  const [isSpeciesPickerOpen, setIsSpeciesPickerOpen] = useState(false);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; title: string; message: string; onConfirm: () => void } | null>(null);
  
  // Squad State
  const [activeSquadId, setActiveSquadId] = useState(1);
  const [selectingSlot, setSelectingSlot] = useState<{ squadId: number, position: number } | null>(null);

  // Scan State
  const [scanPreviewFiles, setScanPreviewFiles] = useState<File[]>([]);
  const [isScanPreviewOpen, setIsScanPreviewOpen] = useState(false);
  const [scanResults, setScanResults] = useState<ScanResult[]>([]);
  const [isScanResultsOpen, setIsScanResultsOpen] = useState(false);
  const [scanProgress, setScanProgress] = useState<{ current: number, total: number } | null>(null);
  const globalFileInputRef = useRef<HTMLInputElement>(null);
  const abortScanRef = useRef(false);

  // Offline Detection
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Persistence
  useEffect(() => {
     localStorage.setItem('paltracker-collection-v3', JSON.stringify(myCollection));
     localStorage.setItem('paltracker-collection-backup', JSON.stringify(myCollection)); // Auto-backup
  }, [myCollection]);

  useEffect(() => {
     localStorage.setItem('paltracker-squads-v2', JSON.stringify(squads));
  }, [squads]);

  useEffect(() => {
     localStorage.setItem('paltracker-checked-traits', JSON.stringify(checkedTraits));
  }, [checkedTraits]);

  // Toast Helper
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const removeToast = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  // --- Handlers ---
  
  // Data Management Handlers
  const handleExportData = () => {
      const data = {
          collection: myCollection,
          squads: squads,
          traits: checkedTraits,
          version: 'v3'
      };
      const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `paltracker-master-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      addToast("Master Copy Exported Successfully", 'success');
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
          try {
              const data = JSON.parse(event.target?.result as string);
              if (data.collection) setMyCollection(data.collection);
              if (data.squads) setSquads(data.squads);
              if (data.traits) setCheckedTraits(data.traits);
              addToast("Data Restored Successfully", 'success');
              setIsSettingsOpen(false);
          } catch (err) {
              addToast("Invalid File Format", 'error');
          }
      };
      reader.readAsText(file);
  };

  const handleResetData = () => {
      if (confirm("WARNING: This will wipe all your local data. Are you sure?")) {
          setMyCollection([]);
          setSquads([
             { id: 1, name: 'Squad 1', positions: Array(7).fill(null) },
             { id: 2, name: 'Squad 2', positions: Array(7).fill(null) },
             { id: 3, name: 'Squad 3', positions: Array(7).fill(null) },
             { id: 4, name: 'Squad 4', positions: Array(7).fill(null) }
          ]);
          setCheckedTraits([]);
          addToast("Factory Reset Complete", 'info');
          setIsSettingsOpen(false);
      }
  };

  const handleAddNewPalmon = (species: PalmonSpecies) => {
      const newPalmon: OwnedPalmon = {
          id: crypto.randomUUID(),
          speciesId: species.id,
          nickname: species.name,
          level: 1,
          cp: 0,
          starSegments: 0,
          stats: { ...species.baseStats },
          traits: []
      };
      setMyCollection(prev => [...prev, newPalmon]);
      addToast(`Added ${species.name} to collection`, 'success');
      setIsSpeciesPickerOpen(false);
  };

  const handleUpdatePalmon = (updated: OwnedPalmon) => {
      setMyCollection(prev => prev.map(p => p.id === updated.id ? updated : p));
      setEditingPalmon(updated);
  };

  const handleDeletePalmon = (id: string) => {
      setConfirmModal({
          isOpen: true,
          title: "Release Palmon?",
          message: "Are you sure you want to release this Palmon? This action cannot be undone.",
          onConfirm: () => {
              setMyCollection(prev => prev.filter(p => p.id !== id));
              // Also remove from squads
              setSquads(prev => prev.map(s => ({
                  ...s,
                  positions: s.positions.map(pid => pid === id ? null : pid)
              })));
              setEditingPalmon(undefined);
              setConfirmModal(null);
              addToast("Palmon released", 'info');
          }
      });
  };

  const handleDuplicatePalmon = (source: OwnedPalmon) => {
      const duplicate: OwnedPalmon = {
          ...source,
          id: crypto.randomUUID(),
          nickname: `${source.nickname} (Copy)`
      };
      setMyCollection(prev => [...prev, duplicate]);
      setEditingPalmon(duplicate); // Switch to editing the new copy
      addToast("Palmon duplicated", 'success');
  };

  const handleEvolvePalmon = (palmonId: string, targetSpeciesId: string) => {
     const targetSpecies = PALMON_SPECIES.find(s => s.id === targetSpeciesId);
     if (!targetSpecies) return;

     setMyCollection(prev => prev.map(p => {
         if (p.id === palmonId) {
             return {
                 ...p,
                 speciesId: targetSpeciesId,
                 nickname: targetSpecies.name,
                 stats: targetSpecies.baseStats // Reset base stats to new form (keeping level/stars/traits)
             };
         }
         return p;
     }));
     
     // Update editing view if open
     if (editingPalmon && editingPalmon.id === palmonId) {
         setEditingPalmon(prev => prev ? ({
             ...prev,
             speciesId: targetSpeciesId,
             nickname: targetSpecies.name,
             stats: targetSpecies.baseStats
         }) : undefined);
     }
     
     addToast(`Evolved into ${targetSpecies.name}!`, 'success');
  };

  // Reordering
  const handleMovePalmon = (fromIndex: number, toIndex: number) => {
      const newCollection = [...myCollection];
      const [movedItem] = newCollection.splice(fromIndex, 1);
      newCollection.splice(toIndex, 0, movedItem);
      setMyCollection(newCollection);
  };

  // Scanning Logic
  const handleScanFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
          setScanPreviewFiles(Array.from(e.target.files));
          setIsScanPreviewOpen(true);
      }
      e.target.value = ''; // Reset
  };

  const fileToBase64 = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve((reader.result as string).split(',')[1]);
          reader.onerror = error => reject(error);
      });
  };

  const handleStopScan = () => {
    abortScanRef.current = true;
  };

  const performBatchScan = async () => {
    setIsScanPreviewOpen(false);
    setScanProgress({ current: 0, total: scanPreviewFiles.length });
    abortScanRef.current = false;
    
    const results: ScanResult[] = [];
    const newPalmons: OwnedPalmon[] = [];

    // Helper to pause execution
    const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    // SEQUENTIAL PROCESSING to avoid browser/API overload
    for (let i = 0; i < scanPreviewFiles.length; i++) {
        if (abortScanRef.current) {
            addToast("Scanning Aborted by User", 'info');
            break;
        }

        const file = scanPreviewFiles[i];
        setScanProgress({ current: i + 1, total: scanPreviewFiles.length });
        
        // Rate Limiting: Wait 4.5 seconds between requests to stay under ~15 RPM free tier limit
        if (i > 0) await wait(4500);

        try {
            const base64 = await fileToBase64(file);
            let stats;
            
            // API Call with Retry Logic for Rate Limits (429)
            try {
                stats = await parsePalmonStatsFromImage(base64);
            } catch (err: any) {
                // If Rate Limit hit, wait 20 seconds and retry once
                if (err.message === "RATE_LIMIT_EXCEEDED") {
                    console.log(`Rate limit hit on image ${i + 1}. Pausing for 20s...`);
                    await wait(20000); 
                    stats = await parsePalmonStatsFromImage(base64); // Retry
                } else {
                    throw err; // Other errors propagate
                }
            }
            
            const species = PALMON_SPECIES.find(s => s.name.toLowerCase() === stats.speciesName?.toLowerCase());
            
            if (species) {
                // Map scanned trait strings to real Trait objects
                const mappedTraits: Trait[] = [];
                if (stats.traits && Array.isArray(stats.traits)) {
                    stats.traits.forEach((t: any) => {
                        const found = TRAITS_DATABASE.find(dbT => 
                            dbT.name.toLowerCase() === t.name.toLowerCase() && 
                            dbT.tier.toLowerCase() === t.tier.toLowerCase()
                        );
                        if (found) mappedTraits.push(found);
                    });
                }

                const newPalmon: OwnedPalmon = {
                    id: crypto.randomUUID(), // Guarantee unique ID
                    speciesId: species.id,
                    nickname: species.name, 
                    level: stats.level || 1,
                    cp: stats.cp || 0,
                    starSegments: stats.starSegments || 0,
                    stats: stats.stats ? { ...species.baseStats, ...stats.stats } : species.baseStats,
                    traits: mappedTraits,
                };
                newPalmons.push(newPalmon);
                results.push({ file, status: 'success', palmonName: species.name });
            } else {
                results.push({ file, status: 'failure', reason: `Unknown Species: "${stats.speciesName}"` });
            }
        } catch (error) {
            results.push({ file, status: 'failure', reason: "API Limit / Parse Failed" });
        }
    }

    // Batch Add Successful Scans
    if (newPalmons.length > 0) {
        setMyCollection(prev => [...prev, ...newPalmons]);
    }

    setScanResults(results);
    setScanProgress(null);
    setIsScanResultsOpen(true);
  };

  // Trait Checklist
  const toggleTraitCheck = (traitName: string) => {
      setCheckedTraits(prev => 
          prev.includes(traitName) 
             ? prev.filter(t => t !== traitName) 
             : [...prev, traitName]
      );
  };

  // Squad Assignment
  const handleAssignToSquad = (palmonId: string) => {
      if (!selectingSlot) return;
      const { squadId, position } = selectingSlot;

      // Check if already assigned to ANY squad, if so remove
      setSquads(prev => prev.map(sq => ({
          ...sq,
          positions: sq.positions.map(pid => pid === palmonId ? null : pid)
      })));

      // Assign to new slot
      setSquads(prev => prev.map(sq => {
          if (sq.id === squadId) {
              const newPositions = [...sq.positions];
              newPositions[position] = palmonId;
              return { ...sq, positions: newPositions };
          }
          return sq;
      }));

      setSelectingSlot(null);
      addToast("Assigned to Squad", 'success');
  };

  const handleRemoveFromSquad = (squadId: number, position: number) => {
      setSquads(prev => prev.map(sq => {
          if (sq.id === squadId) {
              const newPositions = [...sq.positions];
              newPositions[position] = null;
              return { ...sq, positions: newPositions };
          }
          return sq;
      }));
  };

  // --- Filtering ---
  const filteredCollection = myCollection.filter(p => {
      const species = PALMON_SPECIES.find(s => s.id === p.speciesId);
      const matchesSearch = p.nickname.toLowerCase().includes(search.toLowerCase()) || 
                            species?.name.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
  });

  const filteredSpeciesRef = PALMON_SPECIES.filter(s => 
      s.name.toLowerCase().includes(search.toLowerCase())
  );

  // --- Navigation Logic for Modal ---
  // Determine which list we are navigating (Ref vs Collection)
  const currentNavList = editingPalmon 
      ? filteredCollection 
      : (viewingSpecies ? filteredSpeciesRef : []);
  
  const currentNavIndex = editingPalmon
      ? filteredCollection.findIndex(p => p.id === editingPalmon.id)
      : (viewingSpecies ? filteredSpeciesRef.findIndex(s => s.id === viewingSpecies.id) : -1);

  const handleNext = () => {
      if (currentNavIndex === -1 || currentNavIndex >= currentNavList.length - 1) return;
      if (editingPalmon) {
          setEditingPalmon(filteredCollection[currentNavIndex + 1]);
      } else if (viewingSpecies) {
          setViewingSpecies(filteredSpeciesRef[currentNavIndex + 1]);
      }
  };

  const handlePrev = () => {
      if (currentNavIndex <= 0) return;
      if (editingPalmon) {
          setEditingPalmon(filteredCollection[currentNavIndex - 1]);
      } else if (viewingSpecies) {
          setViewingSpecies(filteredSpeciesRef[currentNavIndex - 1]);
      }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      
      {/* --- Top Header (Fixed) --- */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 shadow-xl z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
           {/* Logo */}
           <div className="flex items-center gap-3">
               <div className="bg-gradient-to-br from-brand-400 to-blue-600 p-2 rounded-xl shadow-lg shadow-brand-500/20">
                   <Zap className="text-white" size={24} />
               </div>
               <div>
                   <h1 className="text-2xl font-black tracking-tight text-white leading-none">PalTracker</h1>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Companion App</p>
               </div>
           </div>

           {/* Search Bar */}
           <div className="relative w-full md:w-96 group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-400 transition-colors" size={18} />
               <input 
                 type="text" 
                 placeholder="Search Palmon, traits..." 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
               />
           </div>

           {/* Nav Tabs */}
           <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
               {[
                   { id: 'collection', label: 'My Collection', icon: Users },
                   { id: 'species', label: 'Reference', icon: BookOpen },
                   { id: 'squads', label: 'Squads', icon: Swords },
                   { id: 'traits', label: 'Traits', icon: ScrollText },
               ].map(tab => (
                   <button
                    key={tab.id}
                    onClick={() => setView(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                        view === tab.id 
                            ? 'bg-slate-800 text-brand-400 shadow-sm' 
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                   >
                       <tab.icon size={16} />
                       <span className="hidden sm:inline">{tab.label}</span>
                   </button>
               ))}
           </div>
           
           {/* Settings Button */}
           <button 
             onClick={() => setIsSettingsOpen(true)}
             className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 shadow-sm transition-colors"
             title="Data Management"
           >
               <Settings size={20} />
           </button>
        </div>
      </header>

      {/* --- Offline Banner --- */}
      {!isOnline && (
          <div className="bg-red-600/10 border-b border-red-500/20 text-red-400 text-xs font-bold py-1 text-center flex items-center justify-center gap-2">
              <WifiOff size={12} /> Offline Mode Active. Changes saved locally.
          </div>
      )}

      {/* --- Main Content (Scrollable) --- */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] relative">
         <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 pointer-events-none"></div>
         <div className="max-w-7xl mx-auto relative z-10 pb-24">
             
             {/* --- VIEW: MY COLLECTION --- */}
             {view === 'collection' && (
                 <div>
                     <div className="flex justify-between items-end mb-6">
                        <div>
                             <h2 className="text-3xl font-black text-white">My Collection</h2>
                             <p className="text-slate-400 text-sm mt-1">Manage your team. ({myCollection.length} Palmon)</p>
                        </div>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => globalFileInputRef.current?.click()}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-transform active:scale-95"
                             >
                                 <Camera size={18} /> Scan
                             </button>
                             <input 
                                ref={globalFileInputRef} 
                                type="file" 
                                accept="image/*" 
                                multiple // Allow multiple file selection
                                className="hidden" 
                                onChange={handleScanFilesSelected} 
                             />

                             <button 
                                onClick={() => setIsSpeciesPickerOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/20 transition-transform active:scale-95"
                             >
                                 <Plus size={18} /> Add Manually
                             </button>
                        </div>
                     </div>

                     {/* Collection Grid */}
                     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                         {filteredCollection.map((palmon, index) => (
                             <PalmonCard 
                                key={palmon.id} 
                                palmon={palmon} 
                                onDelete={handleDeletePalmon}
                                onEdit={(p) => setEditingPalmon(p)}
                                // New reordering props passed via wrapper in PalmonCard if we were doing DnD, 
                                // but for now we rely on the Move Button inside the card.
                                isReorderMode={false} // Global reorder mode disabled in favor of direct action
                                onClick={() => setEditingPalmon(palmon)}
                                onMoveStart={() => {
                                    // Enter Move Mode logic (could be implemented if we stuck with that, 
                                    // but user wanted simpler swap. We can add swap logic later if needed)
                                }}
                             />
                         ))}
                     </div>
                     
                     {filteredCollection.length === 0 && (
                         <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/30">
                             <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                 <Users className="text-slate-600" size={32} />
                             </div>
                             <h3 className="text-xl font-bold text-white mb-2">Collection Empty</h3>
                             <p className="text-slate-500 mb-6">Start by adding your first Palmon.</p>
                             <button onClick={() => setIsSpeciesPickerOpen(true)} className="text-brand-400 font-bold hover:underline">Register Palmon</button>
                         </div>
                     )}
                 </div>
             )}

             {/* --- VIEW: SPECIES REFERENCE --- */}
             {view === 'species' && (
                 <div>
                     <h2 className="text-3xl font-black text-white mb-6">Species Reference</h2>
                     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                         {filteredSpeciesRef.map(species => {
                             const ownedCount = myCollection.filter(p => p.speciesId === species.id).length;
                             return (
                                <button 
                                    key={species.id}
                                    onClick={() => setViewingSpecies(species)}
                                    className="relative group h-32 rounded-xl border border-slate-800 bg-slate-900 hover:border-brand-500 overflow-hidden text-left transition-all hover:shadow-brand-500/20 hover:scale-[1.02]"
                                >
                                    <img src={species.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500" />
                                    <div className={`absolute inset-0 opacity-40 ${TYPE_COLORS[species.type[0]].replace('text-white', '')} mix-blend-multiply`}></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent"></div>
                                    
                                    {/* Owned Badge */}
                                    {ownedCount > 0 && (
                                        <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-lg z-10">
                                            {ownedCount}
                                        </div>
                                    )}

                                    {/* Rarity */}
                                    <span className={`absolute top-2 right-2 text-[10px] font-black italic ${RARITY_COLORS[species.rarity]} z-10`}>{species.rarity}</span>
                                    
                                    <div className="absolute bottom-2 left-2 right-2 z-10">
                                        <div className="font-bold text-white text-xs truncate">{species.name}</div>
                                    </div>
                                </button>
                             );
                         })}
                     </div>
                 </div>
             )}

             {/* --- VIEW: SQUADS --- */}
             {view === 'squads' && (
                 <div className="max-w-4xl mx-auto">
                     <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-black text-white">Squad Management</h2>
                        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                            {squads.map(sq => (
                                <button
                                    key={sq.id}
                                    onClick={() => setActiveSquadId(sq.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                        activeSquadId === sq.id ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    {sq.name}
                                </button>
                            ))}
                        </div>
                     </div>
                     
                     {/* Battlefield Layout */}
                     <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
                         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-5 pointer-events-none"></div>
                         
                         <div className="mb-8">
                             <div className="flex items-center gap-2 mb-4">
                                 <Swords className="text-red-500" />
                                 <h3 className="text-xl font-bold text-white">Back Row (Attackers)</h3>
                             </div>
                             <div className="grid grid-cols-4 gap-3">
                                 {[0, 1, 2, 3].map(pos => (
                                     <SquadSlot 
                                        key={pos} 
                                        position={pos}
                                        palmonId={squads.find(s => s.id === activeSquadId)?.positions[pos] || null}
                                        collection={myCollection}
                                        onClick={() => setSelectingSlot({ squadId: activeSquadId, position: pos })}
                                        onRemove={squads.find(s => s.id === activeSquadId)?.positions[pos] ? () => handleRemoveFromSquad(activeSquadId, pos) : undefined}
                                     />
                                 ))}
                             </div>
                         </div>

                         <div>
                             <div className="flex items-center gap-2 mb-4">
                                 <Shield className="text-blue-500" />
                                 <h3 className="text-xl font-bold text-white">Front Row (Defenders)</h3>
                             </div>
                             <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
                                 {[4, 5, 6].map(pos => (
                                     <SquadSlot 
                                        key={pos} 
                                        position={pos}
                                        palmonId={squads.find(s => s.id === activeSquadId)?.positions[pos] || null}
                                        collection={myCollection}
                                        onClick={() => setSelectingSlot({ squadId: activeSquadId, position: pos })}
                                        onRemove={squads.find(s => s.id === activeSquadId)?.positions[pos] ? () => handleRemoveFromSquad(activeSquadId, pos) : undefined}
                                     />
                                 ))}
                             </div>
                         </div>
                     </div>
                 </div>
             )}

             {/* --- VIEW: TRAITS --- */}
             {view === 'traits' && (
                 <div>
                     <h2 className="text-3xl font-black text-white mb-6">Trait Checklist</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {['Offensive', 'Defensive', 'Production', 'Timer', 'Other'].map(category => (
                             <CollapsibleSection key={category} title={category} className="h-fit">
                                 <div className="space-y-1">
                                     {TRAITS_DATABASE.filter(t => t.category === category).map((trait, idx) => {
                                         // Check if this trait exists on ANY palmon in collection
                                         const autoDetected = myCollection.some(p => p.traits.some(pt => pt.name === trait.name));
                                         const isChecked = checkedTraits.includes(trait.name) || autoDetected;
                                         
                                         return (
                                             <div 
                                                key={idx} 
                                                onClick={() => !autoDetected && toggleTraitCheck(trait.name)}
                                                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${isChecked ? 'bg-slate-700/50' : 'hover:bg-slate-700/30'}`}
                                             >
                                                 <div className={`w-5 h-5 rounded flex items-center justify-center font-bold text-[10px] shrink-0 ${TRAIT_TIER_COLORS[trait.tier].split(' ').filter(c => !c.startsWith('border-')).join(' ')}`}>
                                                     {trait.tier}
                                                 </div>
                                                 <div className="flex-1 min-w-0">
                                                     <div className={`text-sm font-bold ${isChecked ? 'text-white' : 'text-slate-400'}`}>{trait.name}</div>
                                                     <div className="text-[10px] text-slate-500 truncate">{trait.description}</div>
                                                 </div>
                                                 {autoDetected ? (
                                                     <CheckCircle2 size={18} className="text-emerald-500" />
                                                 ) : isChecked ? (
                                                     <CheckSquare size={18} className="text-brand-400" />
                                                 ) : (
                                                     <Square size={18} className="text-slate-600" />
                                                 )}
                                             </div>
                                         );
                                     })}
                                 </div>
                             </CollapsibleSection>
                         ))}
                     </div>
                 </div>
             )}

         </div>
      </main>

      {/* --- Modals & Overlays --- */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      {editingPalmon && (
          <PalmonDetailModal 
            species={PALMON_SPECIES.find(s => s.id === editingPalmon.speciesId)!}
            palmon={editingPalmon}
            onClose={() => setEditingPalmon(undefined)}
            onSave={handleUpdatePalmon}
            onDelete={handleDeletePalmon}
            onDuplicate={handleDuplicatePalmon}
            onEvolve={handleEvolvePalmon}
            onNext={handleNext}
            onPrev={handlePrev}
          />
      )}
      
      {viewingSpecies && (
          <PalmonDetailModal 
            species={viewingSpecies}
            onClose={() => setViewingSpecies(null)}
            onAddFromReference={() => handleAddNewPalmon(viewingSpecies)}
            onSwitchSpecies={(s) => setViewingSpecies(s)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
      )}

      <SpeciesPickerModal 
        isOpen={isSpeciesPickerOpen} 
        onClose={() => setIsSpeciesPickerOpen(false)}
        onSelect={handleAddNewPalmon}
        ownedCounts={myCollection.reduce((acc, p) => ({ ...acc, [p.speciesId]: (acc[p.speciesId] || 0) + 1 }), {} as Record<string, number>)}
      />

      <RosterSelectionModal 
        isOpen={!!selectingSlot}
        onClose={() => setSelectingSlot(null)}
        collection={myCollection}
        onSelect={handleAssignToSquad}
        unavailableIds={[]} // We handle reassignment logic inside handler now
      />

      <ConfirmModal 
        isOpen={!!confirmModal}
        {...confirmModal!}
        onCancel={() => setConfirmModal(null)}
      />

      <DataManagementModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onExport={handleExportData}
        onImport={handleImportData}
        onReset={handleResetData}
      />

      {/* Scanning Modals */}
      <ScanPreviewModal 
        isOpen={isScanPreviewOpen}
        files={scanPreviewFiles}
        onClose={() => setIsScanPreviewOpen(false)}
        onRemove={(idx) => setScanPreviewFiles(prev => prev.filter((_, i) => i !== idx))}
        onScan={performBatchScan}
      />

      <ScanResultsModal 
        isOpen={isScanResultsOpen}
        results={scanResults}
        onClose={() => setIsScanResultsOpen(false)}
      />

      {/* Progress Overlay */}
      {scanProgress && (
          <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md">
              <Loader2 size={64} className="text-brand-500 animate-spin mb-4" />
              <h3 className="text-2xl font-black text-white mb-2">Processing Scans</h3>
              <p className="text-slate-400 font-mono">Image {scanProgress.current} of {scanProgress.total}</p>
              <div className="w-64 h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                  <div 
                    className="h-full bg-brand-500 transition-all duration-300"
                    style={{ width: `${(scanProgress.current / scanProgress.total) * 100}%` }}
                  ></div>
              </div>
              <button 
                onClick={handleStopScan} 
                className="mt-6 px-6 py-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg font-bold transition-colors shadow-lg border border-red-500/50"
              >
                Stop Scanning
              </button>
          </div>
      )}
      
    </div>
  );
}
