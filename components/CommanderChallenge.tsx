
import React, { useState } from 'react';
import { Scale, Shield, Sword, Check, Star, RefreshCw, AlertTriangle } from 'lucide-react';
import { SIM_STEPS } from '../constants';
import { SimOption } from '../types';

interface CommanderChallengeProps {
  onSimComplete: () => void;
}

const CommanderChallenge: React.FC<CommanderChallengeProps> = ({ onSimComplete }) => {
  const [simStep, setSimStep] = useState(0);
  const [simScore, setSimScore] = useState(0);
  const [simFeedback, setSimFeedback] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleSimChoice = (option: SimOption) => {
    if (!option.kingly) {
      setSimScore(s => s + 1);
      setSimFeedback({ type: 'success', text: option.feedback });
    } else {
      setSimFeedback({ type: 'error', text: option.feedback });
    }
    
    setTimeout(() => {
      setSimFeedback(null);
      if (simStep < SIM_STEPS.length - 1) {
        setSimStep(s => s + 1);
      } else {
        setIsFinished(true);
        onSimComplete();
      }
    }, 4000);
  };

  const resetSim = () => {
    setSimStep(0);
    setSimScore(0);
    setSimFeedback(null);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-white p-8 md:p-16 rounded-3xl shadow-2xl border-b-8 border-green-500 text-center">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <Star size={56} fill="currentColor" />
        </div>
        <h2 className="text-4xl font-black text-slate-800 mb-4">REBELLION DE-ESCALATED</h2>
        <p className="text-xl text-slate-500 mb-10 max-w-lg mx-auto leading-relaxed">
          Operational success! You achieved a Constitutional score of <span className="text-slate-900 font-bold">{simScore}/{SIM_STEPS.length}</span>. 
          You proved that the President leads with law, not a crown.
        </p>
        <button 
          onClick={resetSim}
          className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200 mx-auto"
        >
          <RefreshCw size={24} />
          RE-RUN SIMULATION
        </button>
      </div>
    );
  }

  const currentStep = SIM_STEPS[simStep];

  return (
    <div className="bg-white p-6 md:p-12 rounded-3xl shadow-2xl border-t-[12px] border-amber-500 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 p-8 opacity-5 text-amber-900">
        <Scale size={200} />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shadow-inner">
              <Scale size={32} />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">Presidential Command</h2>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black bg-amber-500 text-white px-2 py-0.5 rounded">PHASE {simStep + 1}</span>
                <p className="text-slate-400 font-bold text-xs">WHISKEY CRISIS PROTOCOL</p>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            {SIM_STEPS.map((_, i) => (
                <div key={i} className={`h-1.5 w-12 rounded-full ${i <= simStep ? 'bg-amber-500' : 'bg-slate-100'}`} />
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xl md:text-2xl text-slate-700 leading-snug font-serif font-bold bg-slate-50 p-6 rounded-2xl border-l-4 border-amber-500 italic">
            "{currentStep.question}"
          </h3>
        </div>

        {simFeedback ? (
          <div className={`p-8 rounded-2xl animate-in zoom-in-95 fade-in slide-in-from-bottom-8 duration-500 shadow-xl ${
            simFeedback.type === 'success' ? 'bg-green-50 border-2 border-green-500 text-green-900' : 'bg-red-50 border-2 border-red-500 text-red-900'
          }`}>
            <div className="flex items-center gap-4 mb-3">
              <div className={`p-2 rounded-lg ${simFeedback.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                {simFeedback.type === 'success' ? <Check size={24} /> : <AlertTriangle size={24} />}
              </div>
              <span className="font-black text-lg uppercase tracking-wider">
                {simFeedback.type === 'success' ? 'Constitutional Choice!' : 'Kingly Error!'}
              </span>
            </div>
            <p className="text-lg font-medium opacity-90">{simFeedback.text}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {currentStep.options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => handleSimChoice(opt)}
                className="group flex items-center justify-between p-6 rounded-2xl border-2 border-slate-100 hover:border-amber-400 hover:bg-amber-50/50 hover:shadow-lg transition-all text-left bg-white"
              >
                <span className="text-lg font-bold text-slate-700 group-hover:text-amber-900">{opt.text}</span>
                <div className="w-10 h-10 rounded-xl border-2 border-slate-100 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-white flex items-center justify-center transition-all text-slate-300">
                  <Sword size={20} />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommanderChallenge;
