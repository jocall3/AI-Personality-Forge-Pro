
import React, { useState } from 'react';
import { useForgeState } from './hooks/useForgeState';
import Sidebar from './components/Sidebar';
import MainForge from './components/MainForge';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const forgeState = useForgeState();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(!isSidebarOpen)}
        {...forgeState}
      />

      {/* Workspace */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {forgeState.activePersonality ? (
          <MainForge activePersonality={forgeState.activePersonality} onUpdate={(data) => forgeState.updatePersonality(forgeState.activeId!, data)} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-4">
            <div className="p-6 rounded-full bg-slate-100 animate-pulse">
              <Sparkles size={64} className="text-slate-300" />
            </div>
            <h2 className="text-2xl font-bold">No Personality Selected</h2>
            <p>Select a persona from the sidebar or create a new one to begin.</p>
            <button 
              onClick={forgeState.addPersonality}
              className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Create Your First Personality
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
