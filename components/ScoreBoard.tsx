
import React from 'react';
import { Star, Trophy, Activity } from 'lucide-react';

interface ScoreBoardProps {
  tasksTotal: number;
  tasksDone: number;
  simComplete: boolean;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ tasksTotal, tasksDone, simComplete }) => {
  const isMissionPerfect = tasksDone === tasksTotal && simComplete;

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-wrap items-center justify-between gap-6 shadow-xl border-b-4 border-blue-600 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-4 -top-4 text-white/5 rotate-12 pointer-events-none">
        <Trophy size={140} />
      </div>

      <div className="flex items-center gap-4 relative z-10">
        <div className="bg-amber-500 p-3 rounded-full shadow-lg shadow-amber-500/30">
          <Star className="text-white fill-white" size={24} />
        </div>
        <div>
          <div className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-1">Current Progress</div>
          <div className="text-2xl font-black flex items-center gap-2">
            {tasksDone}/{tasksTotal} <span className="text-sm font-medium text-slate-400">Tasks Unlocked</span>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-xs relative z-10">
        <div className="flex justify-between text-xs font-bold uppercase mb-2 text-slate-400">
            <span>Overall Completion</span>
            <span>{Math.round((tasksDone / tasksTotal) * 100)}%</span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div 
            className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${(tasksDone / tasksTotal) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-slate-800/80 backdrop-blur px-5 py-3 rounded-xl border border-white/10 relative z-10 min-w-[200px]">
        <div className="flex items-center gap-2 text-slate-400 mb-1">
          <Activity size={14} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Mission Status</span>
        </div>
        <div className={`text-sm font-bold tracking-tight ${isMissionPerfect ? 'text-green-400' : 'text-amber-400 animate-pulse'}`}>
          {isMissionPerfect ? "LEGENDARY CONSTITUTIONALIST" : "FIELD OPERATIVE ACTIVE"}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
