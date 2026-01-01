
import React, { useState, useRef, useEffect } from 'react';
import { AdvancedSystemPrompt, ChatMessage } from '../types';
import { geminiService } from '../services/gemini';
import { Send, User, Bot, Loader2, Eraser, Download } from 'lucide-react';

interface TestbedProps {
  personality: AdvancedSystemPrompt;
}

const Testbed: React.FC<TestbedProps> = ({ personality }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let fullResponse = "";
      const modelMsg: ChatMessage = {
        role: 'model',
        content: "",
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, modelMsg]);

      const stream = geminiService.streamChat(input, messages, personality);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          return [...prev.slice(0, -1), { ...last, content: fullResponse }];
        });
      }
    } catch (e) {
      setMessages(prev => [...prev, {
        role: 'system',
        content: `Error occurred: ${e instanceof Error ? e.message : 'Unknown error'}`,
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-16rem)] flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      {/* Testbed Header */}
      <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Live Integration Session</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setMessages([])} 
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-white rounded transition-all"
            title="Clear Chat"
          >
            <Eraser size={16} />
          </button>
          <button 
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-white rounded transition-all"
            title="Export Session"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center gap-4 py-20">
            <div className="p-4 bg-slate-50 rounded-full">
              <Bot size={48} className="opacity-20" />
            </div>
            <p className="max-w-xs text-sm">Session initialized. Send a message to see how <b>{personality.name}</b> responds to your current configuration.</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`
              w-8 h-8 rounded-lg shrink-0 flex items-center justify-center shadow-sm
              ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}
              ${msg.role === 'system' ? 'bg-red-50 text-red-500' : ''}
            `}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`
              max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
              ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}
              ${msg.role === 'system' ? 'bg-red-50 border border-red-100 text-red-700 italic' : ''}
            `}>
              <div className="whitespace-pre-wrap break-words">{msg.content || (isLoading && idx === messages.length - 1 ? "..." : "")}</div>
              <p className={`text-[10px] mt-2 opacity-40 text-right ${msg.role === 'user' ? 'text-white' : 'text-slate-500'}`}>
                {new Date(msg.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length-1]?.content === "" && (
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center animate-pulse">
              <Bot size={16} className="text-slate-400" />
            </div>
            <div className="bg-slate-50 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-3">
              <Loader2 size={16} className="text-indigo-500 animate-spin" />
              <span className="text-sm text-slate-500 italic">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-slate-50 border-t border-slate-100">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder={`Message ${personality.name}...`}
            className="w-full pl-6 pr-12 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all pr-16"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`
              absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all
              ${input.trim() && !isLoading ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200' : 'bg-slate-100 text-slate-400'}
            `}
          >
            <Send size={20} />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-[10px] text-slate-400 font-medium">USING MODEL: {personality.modelConfig.modelName.toUpperCase()}</p>
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">Powered by Google Gemini 3</p>
        </div>
      </div>
    </div>
  );
};

export default Testbed;
