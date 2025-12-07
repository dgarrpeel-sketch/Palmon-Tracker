
import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X, Image as ImageIcon } from 'lucide-react';
import { ScanResult } from '../types';

interface ScanResultsModalProps {
  isOpen: boolean;
  results: ScanResult[];
  onClose: () => void;
}

export const ScanResultsModal: React.FC<ScanResultsModalProps> = ({
  isOpen,
  results,
  onClose
}) => {
  const [previews, setPreviews] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) {
        setPreviews({});
        return;
    }

    // Generate previews for failed items to help user identify them
    const newPreviews: Record<string, string> = {};
    results.forEach((res, idx) => {
        if (res.status === 'failure') {
            newPreviews[idx] = URL.createObjectURL(res.file);
        }
    });
    setPreviews(newPreviews);

    return () => {
        Object.values(newPreviews).forEach(url => URL.revokeObjectURL(url));
    };
  }, [isOpen, results]);

  if (!isOpen) return null;

  const successCount = results.filter(r => r.status === 'success').length;
  const failureCount = results.filter(r => r.status === 'failure').length;
  const failures = results.filter(r => r.status === 'failure');

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl h-[80vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative">
         {/* Header */}
         <div className="p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur z-10">
            <h3 className="font-black text-2xl text-white flex items-center gap-2">
               Scan Results
            </h3>
            <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 size={18} /> {successCount} Added
                </div>
                {failureCount > 0 && (
                    <div className="flex items-center gap-2 text-red-400 font-bold">
                        <AlertCircle size={18} /> {failureCount} Failed
                    </div>
                )}
            </div>
            <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-slate-800 rounded-full transition-colors"><X className="text-slate-400 hover:text-white" /></button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-950 custom-scrollbar">
             {failureCount === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-slate-500">
                     <CheckCircle2 size={64} className="mb-4 text-emerald-500 opacity-50" />
                     <p className="text-xl font-bold text-white">All scans successful!</p>
                     <p className="text-sm mt-2">{successCount} Palmon added to your collection.</p>
                 </div>
             ) : (
                 <div className="space-y-4">
                    <h4 className="font-bold text-red-400 uppercase tracking-wider text-xs border-b border-red-900/30 pb-2 mb-4">Failed Items ({failureCount})</h4>
                    
                    {failures.map((res, idx) => {
                        // Find original index to get preview
                        const originalIndex = results.indexOf(res);
                        return (
                            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-4 items-center">
                                <div className="w-16 h-16 bg-black rounded-lg border border-slate-700 overflow-hidden shrink-0 relative">
                                    {previews[originalIndex] ? (
                                        <img src={previews[originalIndex]} alt="Failed scan" className="w-full h-full object-cover opacity-80" />
                                    ) : (
                                        <ImageIcon className="text-slate-600 m-auto mt-4" size={24} />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="text-sm font-bold text-slate-200 truncate">{res.file.name}</div>
                                    <div className="text-xs text-red-400 mt-1 font-mono">{res.reason || "Unknown Error"}</div>
                                </div>
                            </div>
                        );
                    })}
                 </div>
             )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-800 bg-slate-900 flex justify-end z-10">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/20 transition-transform active:scale-95"
              >
                  Done
              </button>
          </div>
      </div>
    </div>
  );
};
