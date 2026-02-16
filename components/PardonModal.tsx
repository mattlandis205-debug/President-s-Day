
import React from 'react';
import { Gavel, X, Info, ShieldCheck } from 'lucide-react';

interface PardonModalProps {
  onClose: () => void;
}

const PardonModal: React.FC<PardonModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-[60] animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl p-8 md:p-12 max-w-xl border-t-[16px] border-blue-600 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Background decorative element */}
        <div className="absolute top-0 right-0 p-8 opacity-5 text-blue-900">
            <ShieldCheck size={180} />
        </div>

        <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
        >
            <X size={28} />
        </button>

        <div className="relative z-10">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8 mx-auto shadow-inner">
                <Gavel size={40} />
            </div>
            
            <h2 className="text-3xl font-black text-center text-slate-800 mb-6 tracking-tight">Understanding Constitutional Power</h2>
            
            <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-blue-500">
                    <p className="text-slate-700 text-lg leading-relaxed font-serif italic">
                        "Washington knew that if HE alone decided how much people were taxed, he would be no different from a King."
                    </p>
                </div>
                
                <p className="text-slate-600 text-base leading-relaxed">
                    By following the Constitution, Washington ensured that <strong>Congress</strong>—the branch closest to the people—was responsible for tax laws. This proved that in America, laws are made by <strong>elected representatives</strong>, not by the will of a single ruler.
                </p>

                <div className="bg-blue-600 text-white p-6 rounded-2xl flex items-center gap-4">
                    <div className="bg-white/20 p-2 rounded-lg">
                        <Info size={24} />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-wide">
                        KEY TAKEAWAY: The President enforces the law, but the People (through Congress) make the law.
                    </p>
                </div>
            </div>

            <button 
                onClick={onClose} 
                className="w-full mt-10 bg-slate-800 hover:bg-slate-900 text-white py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-slate-200 active:scale-[0.98]"
            >
                I UNDERSTAND THE PRECEDENT
            </button>
        </div>
      </div>
    </div>
  );
};

export default PardonModal;
