
import React, { useState } from 'react';
import { AdvancedSystemPrompt } from '../types';
import Editor from './Editor';
import Testbed from './Testbed';
import Analytics from './Analytics';
import KnowledgeBase from './KnowledgeBase';
import Tools from './Tools';
import { Edit3, Zap, Database, Hammer, BarChart3, Rocket, Lock, History } from 'lucide-react';

interface MainForgeProps {
  activePersonality: AdvancedSystemPrompt;
  onUpdate: (data: Partial<AdvancedSystemPrompt>) => void;
}

type Tab = 'editor' | 'testbed' | 'knowledge' | 'tools' | 'analytics' | 'deployment' | 'security' | 'history';

const MainForge: React.FC<MainForgeProps> = ({ activePersonality, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<Tab>('editor');

  const tabs = [
    { id: 'editor', icon: Edit3, label: 'Persona' },
    { id: 'testbed', icon: Zap, label: 'Testbed' },
    { id: 'knowledge', icon: Database, label: 'Knowledge' },
    { id: 'tools', icon: Hammer, label: 'Tools' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'deployment', icon: Rocket, label: 'Deploy' },
    { id: 'security', icon: Lock, label: 'Security' },
    { id: 'history', icon: History, label: 'History' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
      {/* Header Bar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            {activePersonality.name}
            <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-bold uppercase">
              {activePersonality.version}
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">{activePersonality.description || 'No description provided.'}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded font-semibold hover:bg-indigo-700 shadow-sm transition-all">
            Deploy v{activePersonality.version}
          </button>
        </div>
      </header>

      {/* Tabs Menu */}
      <nav className="bg-white border-b border-slate-200 flex px-6 shrink-0 z-10">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all relative
              ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}
            `}
          >
            <tab.icon size={16} />
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
          </button>
        ))}
      </nav>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-slate-50">
        <div className="max-w-6xl mx-auto h-full">
          {activeTab === 'editor' && <Editor data={activePersonality} onUpdate={onUpdate} />}
          {activeTab === 'testbed' && <Testbed personality={activePersonality} />}
          {activeTab === 'analytics' && <Analytics personality={activePersonality} />}
          {activeTab === 'knowledge' && <KnowledgeBase data={activePersonality.contextRetrieval} onUpdate={(val) => onUpdate({ contextRetrieval: val })} />}
          {activeTab === 'tools' && <Tools data={activePersonality.toolUseConfig} onUpdate={(val) => onUpdate({ toolUseConfig: val })} />}
          
          {(activeTab === 'deployment' || activeTab === 'security' || activeTab === 'history') && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4 bg-white rounded-xl border border-slate-200">
               <div className="p-4 bg-slate-50 rounded-full">
                 <Rocket size={48} className="text-slate-300" />
               </div>
               <h3 className="text-lg font-bold uppercase tracking-widest">Premium Module</h3>
               <p className="max-w-md text-center">Module "{activeTab.toUpperCase()}" is part of the Enterprise Platform and requires a high-tier project key.</p>
               <button className="px-6 py-2 bg-slate-900 text-white rounded hover:bg-slate-800 transition-all font-bold text-sm">Upgrade Workspace</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainForge;
