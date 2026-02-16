
import React from 'react';

const ScreenScrambler: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-hidden flex flex-wrap opacity-95 pointer-events-none">
      {[...Array(60)].map((_, i) => (
        <div 
          key={i} 
          className="w-[10%] h-[10%] border border-white/5" 
          style={{ 
            backgroundColor: i % 2 === 0 ? '#111' : '#222', 
            animation: `flicker ${Math.random() * 0.5 + 0.1}s infinite`,
            animationDelay: `${Math.random()}s`
          }} 
        />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
        <h2 className="text-white font-mono text-5xl md:text-7xl font-black animate-pulse tracking-tighter mb-4">
          SYSTEM ERROR
        </h2>
        <div className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-xl uppercase tracking-widest animate-bounce">
          Signal Scrambled
        </div>
        <p className="mt-8 text-slate-500 font-mono text-sm uppercase max-w-md">
          Emergency protocol active. Deploying visual counter-measures for 4 seconds. Please remain calm.
        </p>
      </div>

      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(0.98); background-color: #333; }
        }
      `}</style>
    </div>
  );
};

export default ScreenScrambler;
