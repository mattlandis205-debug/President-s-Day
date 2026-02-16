
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, History, Sparkles } from 'lucide-react';
import { getAdvisorResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await getAdvisorResponse(messages, input);
    const modelMsg: ChatMessage = { role: 'model', text: response };
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border-t-[12px] border-emerald-500 overflow-hidden flex flex-col h-[600px]">
      <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-lg shadow-emerald-200">
            <History size={24} />
          </div>
          <div>
            <h3 className="font-black text-slate-800">Historical Advisor</h3>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Powered by Gemini Archivist</p>
          </div>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Archive Link Active
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 parchment-bg" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="bg-white p-4 rounded-full shadow-xl mb-4 text-emerald-500">
                <Sparkles size={40} />
            </div>
            <h4 className="text-xl font-bold text-slate-800 mb-2">Welcome to the Archive!</h4>
            <p className="text-slate-500 text-sm max-w-xs italic">
                Ask me anything about George Washington, Alexander Hamilton, or the details of the Whiskey Rebellion!
            </p>
            <div className="mt-8 grid grid-cols-1 gap-2 w-full max-w-sm">
                {['Why was there a whiskey tax?', 'Who were the rebels?', 'How did Washington handle the crisis?'].map(q => (
                    <button 
                        key={q} 
                        onClick={() => setInput(q)}
                        className="bg-white/80 hover:bg-white border border-emerald-200 text-emerald-700 py-2 px-4 rounded-xl text-xs font-bold transition-all text-left"
                    >
                        "{q}"
                    </button>
                ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${
                msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm text-sm font-medium leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-serif text-base'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Loader2 className="animate-spin" size={16} />
              </div>
              <div className="bg-white text-slate-400 p-4 rounded-2xl border border-slate-100 rounded-tl-none italic text-sm">
                Consulting historical documents...
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-3">
          <input 
            type="text"
            className="flex-1 bg-slate-100 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
            placeholder="Ask the Advisor a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 transition-all active:scale-95"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
