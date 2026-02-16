
import React, { useState, useCallback } from 'react';
import { 
  History, 
  Shield, 
  Search, 
  Star, 
  Zap, 
  Layout, 
  Target, 
  MessageCircle, 
  Beaker,
  X
} from 'lucide-react';
import { TASKS, SIM_STEPS } from './constants';
import { ActiveTab } from './types';

// Component Imports
import ScoreBoard from './components/ScoreBoard';
import MissionBoard from './components/MissionBoard';
import CommanderChallenge from './components/CommanderChallenge';
import Artifacts from './components/Artifacts';
import AIAdvisor from './components/AIAdvisor';
import ScreenScrambler from './components/ScreenScrambler';
import PardonModal from './components/PardonModal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('board');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [scrambleActive, setScrambleActive] = useState(false);
  const [showPardonModal, setShowPardonModal] = useState(false);
  const [simComplete, setSimComplete] = useState(false);

  const handleTaskComplete = useCallback((id: string) => {
    setCompletedTasks(prev => ({ ...prev, [id]: true }));
  }, []);

  const triggerScrambler = useCallback(() => {
    setScrambleActive(true);
    setTimeout(() => setScrambleActive(false), 4000);
  }, []);

  return (
    <div className="min-h-screen bg-stone-100 text-slate-900 font-sans pb-20">
      {scrambleActive && <ScreenScrambler />}

      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-200">
              <History size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">History Hunter</h1>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Whiskey Rebellion Challenge</p>
            </div>
          </div>
          
          <nav className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar">
            {[
              { id: 'board', label: 'Mission', icon: Target, color: 'text-blue-600', activeBg: 'bg-white text-blue-600 shadow-sm' },
              { id: 'sim', label: 'Simulator', icon: Shield, color: 'text-amber-600', activeBg: 'bg-white text-amber-600 shadow-sm' },
              { id: 'ai', label: 'Advisor', icon: MessageCircle, color: 'text-emerald-600', activeBg: 'bg-white text-emerald-600 shadow-sm' },
              { id: 'lab', label: 'Lab', icon: Beaker, color: 'text-slate-800', activeBg: 'bg-white text-slate-800 shadow-sm' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all whitespace-nowrap text-sm ${
                  activeTab === tab.id ? tab.activeBg : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-500">
        <ScoreBoard 
          tasksTotal={TASKS.length} 
          tasksDone={Object.values(completedTasks).filter(Boolean).length} 
          simComplete={simComplete}
        />

        <div className="mt-8">
          {activeTab === 'board' && (
            <MissionBoard tasks={TASKS} completedTasks={completedTasks} onComplete={handleTaskComplete} />
          )}
          {activeTab === 'sim' && (
            <CommanderChallenge onSimComplete={() => setSimComplete(true)} />
          )}
          {activeTab === 'ai' && <AIAdvisor />}
          {activeTab === 'lab' && (
            <Artifacts 
              onShowPardon={() => setShowPardonModal(true)} 
              onTriggerScrambler={triggerScrambler} 
            />
          )}
        </div>
      </main>

      {showPardonModal && (
        <PardonModal onClose={() => setShowPardonModal(false)} />
      )}

      <footer className="max-w-5xl mx-auto px-4 py-8 text-center text-slate-400 text-xs font-mono uppercase tracking-[0.2em] border-t border-slate-200 mt-12">
        <p>&copy; 2024 Educational Archives // Constitutional Precedent Protocol</p>
      </footer>
    </div>
  );
};

export default App;
