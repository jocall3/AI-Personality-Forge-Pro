
import React from 'react';
import { ToolOrchestrationConfig, ToolType } from '../types';
import { Hammer, Plus, Code, Globe, Shield, Activity } from 'lucide-react';

interface ToolsProps {
  data: ToolOrchestrationConfig;
  onUpdate: (val: ToolOrchestrationConfig) => void;
}

const Tools: React.FC<ToolsProps> = ({ data, onUpdate }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
            <Hammer size={20} className="text-indigo-500" />
            Function Orchestration
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Tool Use</span>
            <button 
              onClick={() => onUpdate({ ...data, enabled: !data.enabled })}
              className={`w-12 h-6 rounded-full transition-all relative ${data.enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${data.enabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>
        
        {data.enabled ? (
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Execution Strategy</label>
              <select 
                value={data.executionStrategy} 
                onChange={e => onUpdate({ ...data, executionStrategy: e.target.value as any })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="auto">Autonomous (Auto)</option>
                <option value="confirm">Human-in-the-loop (Confirm)</option>
                <option value="planner">Step-by-Step Planner</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Parallel Calls</label>
              <input 
                type="number" 
                value={data.maxToolCallsPerTurn} 
                onChange={e => onUpdate({ ...data, maxToolCallsPerTurn: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
            <Hammer size={32} className="mx-auto opacity-20 mb-2" />
            <p className="text-sm">Functions are disabled. Toggle the switch to add external tools.</p>
          </div>
        )}
      </section>

      {data.enabled && (
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Code size={20} className="text-indigo-500" />
              Available Function Declarations
            </h3>
            <button className="text-xs font-bold px-3 py-1.5 bg-indigo-600 text-white rounded-md flex items-center gap-1 hover:bg-indigo-700 transition-all">
              <Plus size={14} /> Declare Tool
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              { name: 'WeatherAPI', type: 'api', desc: 'Retrieves real-time weather data by location string.', status: 'Active', icon: Globe },
              { name: 'InternalSQLQuery', type: 'database', desc: 'Executes readonly SQL against the CRM database.', status: 'Restricted', icon: Shield },
              { name: 'CodeRunner', type: 'code_interpreter', desc: 'Executes Python code in a safe sandbox.', status: 'Active', icon: Activity },
            ].map((tool, i) => (
              <div key={i} className="group p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg border border-slate-200 text-indigo-500">
                      <tool.icon size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{tool.name}</h4>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{tool.type}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${tool.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                    {tool.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{tool.desc}</p>
                <div className="flex justify-between items-center">
                  <button className="text-[10px] font-bold text-indigo-600 hover:underline">Edit Definition</button>
                  <button className="text-[10px] font-bold text-slate-400 hover:text-red-500">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Tools;
