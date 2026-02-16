
import React, { useState } from 'react';
import { Send, CheckCircle, Search, AlertCircle, Info } from 'lucide-react';
import { Task } from '../types';

interface MissionBoardProps {
  tasks: Task[];
  completedTasks: Record<string, boolean>;
  onComplete: (id: string) => void;
}

const MissionBoard: React.FC<MissionBoardProps> = ({ tasks, completedTasks, onComplete }) => {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [shakingId, setShakingId] = useState<string | null>(null);

  const checkAnswer = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const input = (inputs[id] || '').toLowerCase().trim();
    if (task.keywords.some(k => input.includes(k))) {
      onComplete(id);
    } else {
      setShakingId(id);
      setTimeout(() => setShakingId(null), 500);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {tasks.map((task) => {
        const isDone = completedTasks[task.id];
        const isShaking = shakingId === task.id;

        return (
          <div 
            key={task.id} 
            className={`group p-6 rounded-2xl border-2 transition-all duration-300 relative overflow-hidden ${
              isDone 
                ? 'bg-green-50 border-green-500 shadow-sm' 
                : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50 hover:border-blue-400'
            } ${isShaking ? 'animate-bounce border-red-400' : ''}`}
          >
            {/* Status Indicator */}
            <div className="flex justify-between items-center mb-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                isDone ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                TASK {task.id.replace('t', '0')}
              </span>
              {isDone ? (
                <CheckCircle className="text-green-500" size={24} />
              ) : (
                <div className="flex items-center gap-1 text-slate-300">
                    <span className="text-[10px] font-bold">LOCKED</span>
                    <AlertCircle size={20} />
                </div>
              )}
            </div>

            <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
              {task.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">
              "{task.text}"
            </p>
            
            {!isDone ? (
              <div className="flex gap-2">
                <div className="relative flex-1">
                    <input 
                      type="text"
                      placeholder="Transmission code..."
                      className="w-full pl-4 pr-4 py-3 border-2 border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 text-sm font-semibold transition-all"
                      value={inputs[task.id] || ''}
                      onChange={(e) => setInputs(prev => ({ ...prev, [task.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && checkAnswer(task.id)}
                    />
                </div>
                <button 
                  onClick={() => checkAnswer(task.id)}
                  className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                >
                  <Send size={20} />
                </button>
              </div>
            ) : (
              <div className="bg-white border border-green-200 p-4 rounded-xl text-green-700 font-bold flex items-center justify-between text-sm animate-in zoom-in-95">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500/10 p-2 rounded-lg">
                    <Search size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] opacity-50 uppercase font-black">Archive Verified</div>
                    <div className="uppercase tracking-wide">{inputs[task.id]}</div>
                  </div>
                </div>
                <div className="bg-green-500 text-white px-2 py-0.5 rounded text-[10px]">AUTH_OK</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MissionBoard;
