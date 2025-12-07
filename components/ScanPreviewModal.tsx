
import React, { useEffect, useState } from 'react';
import { X, Play, Trash2, Image as ImageIcon } from 'lucide-react';

interface ScanPreviewModalProps {
  isOpen: boolean;
  files: File[];
  onClose: () => void;
  onRemove: (index: number) => void;
  onScan: () => void;
}

export const ScanPreviewModal: React.FC<ScanPreviewModalProps> = ({
  isOpen,
  files,
  onClose,
  onRemove,
  onScan
}) => {
  const [previews, setPreviews] = useState<string[]>([]);

  // Create object URLs for previewing images
  useEffect(() => {
    if (!isOpen || files.length === 0) {
        setPreviews([]);
        return;
    }

    const newPreviews: string[] = [];
    files.forEach(file => {
        const url = URL.createObjectURL(file);
        newPreviews.push(url);
    });
    setPreviews(newPreviews);

    // Cleanup URLs to avoid memory leaks
    return () => {
        newPreviews.forEach(url => URL.revokeObjectURL(url));
    };
  }, [files, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative">
         {/* Header */}
         <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur z-10">
             <div>
                <h3 className="font-black text-2xl text-white flex items-center gap-2">
                   <ImageIcon className="text-brand-400" /> Review Screenshots
                </h3>
                <p className="text-slate-400 text-sm">Verify images before processing ({files.length} selected)</p>
             </div>
             <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors"><X className="text-slate-400 hover:text-white" /></button>
          </div>

          {/* Grid Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-950 custom-scrollbar">
             {files.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-slate-500">
                     <ImageIcon size={48} className="mb-4 opacity-50" />
                     <p>No images selected.</p>
                 </div>
             ) : (
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {previews.map((src, idx) => (
                        <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-700 bg-black shadow-lg aspect-[9/16]">
                            {/* Image - Object Contain ensures FULL image is visible */}
                            <img src={src} alt={`preview-${idx}`} className="w-full h-full object-contain" />
                            
                            {/* Overlay Actions */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                                <button
                                    onClick={() => onRemove(idx)}
                                    className="p-4 bg-red-600 text-white rounded-full hover:bg-red-500 shadow-2xl transform scale-90 group-hover:scale-100 transition-transform border border-white/20"
                                    title="Remove Image"
                                >
                                    <Trash2 size={24} />
                                </button>
                            </div>
                            
                            {/* Filename Badge */}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] px-2 py-1 text-center truncate backdrop-blur-md border-t border-white/10">
                                {files[idx].name}
                            </div>
                        </div>
                    ))}
                 </div>
             )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-800 bg-slate-900 flex justify-end gap-3 z-10">
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                  Cancel
              </button>
              <button
                onClick={onScan}
                disabled={files.length === 0}
                className="px-8 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/20 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95"
              >
                  <Play size={20} className="fill-current" /> 
                  Scan {files.length} Images
              </button>
          </div>
      </div>
    </div>
  );
};
