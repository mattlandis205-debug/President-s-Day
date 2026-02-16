
import React from 'react';
import { Scroll, Zap, BookOpen, AlertCircle, HelpCircle } from 'lucide-react';

interface ArtifactsProps {
  onShowPardon: () => void;
  onTriggerScrambler: () => void;
}

const Artifacts: React.FC<ArtifactsProps> = ({ onShowPardon, onTriggerScrambler }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Primary Source Card */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-slate-100 group">
        <div className="h-48 parchment-bg flex items-center justify-center border-b border-slate-100 relative">
            <div className="absolute top-4 left-4">
                <div className="bg-amber-600/10 text-amber-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Source: Article I, Sec. 7
                </div>
            </div>
            <Scroll size={80} className="text-amber-800/20 group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-black text-slate-800 mb-3 flex items-center gap-2">
            The Revenue Clause
            <HelpCircle size={18} className="text-slate-300" />
          </h3>
          <p className="text-slate-600 font-serif italic text-lg leading-relaxed mb-8">
            “All Bills for raising Revenue shall originate in the House of Representatives...”
          </p>
          <button 
            onClick={onShowPardon} 
            className="w-full bg-slate-800 hover:bg-slate-900 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95"
          >
            <BookOpen size={24} />
            DECODE MEANING
          </button>
        </div>
      </div>

      {/* Utility Card */}
      <div className="bg-slate-900 rounded-3xl shadow-2xl p-8 flex flex-col justify-between border-t-8 border-red-600 relative overflow-hidden">
        {/* Background circuit pattern look */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 text-red-500 mb-6">
            <div className="bg-red-500/20 p-3 rounded-2xl">
                <Zap size={32} />
            </div>
            <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Screen Scrambler</h3>
                <p className="text-xs font-bold text-red-400 uppercase tracking-widest">Teacher Detection Override</p>
            </div>
          </div>
          
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-8 backdrop-blur-sm">
            <div className="flex items-start gap-4 mb-4">
                <AlertCircle className="text-amber-400 shrink-0" size={20} />
                <p className="text-slate-300 text-sm italic leading-relaxed">
                    Teacher looking at your screen? Quick—hit the emergency button! Available at all ye olde computer shoppes. This creates a visual disturbance to mask your historical reconnaissance.
                </p>
            </div>
            <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                <span>Model: SCRAM-2000</span>
                <span>Version: 4.2.0</span>
            </div>
          </div>
        </div>

        <button 
          onClick={onTriggerScrambler} 
          className="relative z-10 w-full bg-red-600 hover:bg-red-500 text-white py-5 rounded-2xl font-black text-xl shadow-[0_6px_0_0_#991b1b] active:shadow-none active:translate-y-1 transition-all"
        >
          ACTIVATE DECEPTION DEVICE
        </button>
      </div>
    </div>
  );
};

export default Artifacts;
