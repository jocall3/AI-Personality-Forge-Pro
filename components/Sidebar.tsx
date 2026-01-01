
import React from 'react';
import { AdvancedSystemPrompt } from '../types';
import { Plus, Trash2, ChevronLeft, ChevronRight, Binary, Cpu } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  toggle: () => void;
  personalities: AdvancedSystemPrompt[];
  activeId: string | null;
  setActiveId: (id: string) => void;
  addPersonality: () => void;
  deletePersonality: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  toggle, 
  personalities, 
  activeId, 
  setActiveId, 
  addPersonality, 
  deletePersonality 
}) => {
  return (
    <aside className={`${isOpen ? 'w-80' : 'w-16'} transition-all duration-300 bg-slate-900 border-r border-slate-800 flex flex-col relative shrink-0`}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-800">
        <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'hidden'}`}>
          <div className="p-2 bg-indigo-600 rounded-lg shrink-0">
            <Cpu size={20} className="text-white" />
          </div>
          <span className="text-white font-bold text-lg whitespace-nowrap">Forge Pro</span>
        </div>
        <button onClick={toggle} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors">
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Add New Button */}
      <div className="p-4">
        <button 
          onClick={addPersonality}
          className={`w-full flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-all ${!isOpen && 'px-0'}`}
          title="Create New Persona"
        >
          <Plus size={18} />
          {isOpen && <span className="font-medium">New Persona</span>}
        </button>
      </div>

      {/* Personality List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
        {personalities.map(p => (
          <div
            key={p.id}
            onClick={() => setActiveId(p.id)}
            className={`
              group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all
              ${activeId === p.id ? 'bg-indigo-600/20 border-l-4 border-indigo-600' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}
            `}
          >
            <div className="flex items-center gap-3 min-w-0">
              <Binary size={18} className={activeId === p.id ? 'text-indigo-400' : 'text-slate-500'} />
              {isOpen && (
                <div className="min-w-0">
                  <p className={`font-medium truncate ${activeId === p.id ? 'text-white' : ''}`}>{p.name}</p>
                  <p className="text-[10px] opacity-60 uppercase tracking-wider">{p.version}</p>
                </div>
              )}
            </div>
            {isOpen && (
              <button 
                onClick={(e) => { e.stopPropagation(); deletePersonality(p.id); }}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-all"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <p className="text-[10px] text-slate-500 text-center uppercase tracking-tighter">Enterprise Digital Foundry v2.4</p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
