
import React from 'react';
import { AdvancedSystemPrompt } from '../types';
import { AlertCircle, User, List, FileCode, Sliders } from 'lucide-react';

interface EditorProps {
  data: AdvancedSystemPrompt;
  onUpdate: (data: Partial<AdvancedSystemPrompt>) => void;
}

const Editor: React.FC<EditorProps> = ({ data, onUpdate }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Basic Identity */}
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
          <User size={20} className="text-indigo-500" />
          Basic Identity
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Persona Name</label>
            <input 
              type="text" 
              value={data.name} 
              onChange={e => onUpdate({ name: e.target.value })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Version</label>
            <input 
              type="text" 
              value={data.version} 
              onChange={e => onUpdate({ version: e.target.value })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1 col-span-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
            <textarea 
              value={data.description} 
              onChange={e => onUpdate({ description: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
            />
          </div>
        </div>
      </section>

      {/* Persona Core */}
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
          <Sliders size={20} className="text-indigo-500" />
          Persona Definition (System Instructions)
        </h3>
        <p className="text-xs text-slate-500 italic">This is the fundamental prompt that shapes the AI's core behavior and identity.</p>
        <textarea 
          value={data.persona} 
          onChange={e => onUpdate({ persona: e.target.value })}
          rows={6}
          className="w-full px-4 py-2 bg-slate-900 text-indigo-100 border border-slate-800 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm leading-relaxed"
          placeholder="Define the core character..."
        />
      </section>

      {/* Rules & Constraints */}
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
          <List size={20} className="text-indigo-500" />
          Behavioral Rules
        </h3>
        <div className="space-y-2">
          {data.rules.map((rule, idx) => (
            <div key={idx} className="flex gap-2">
              <input 
                type="text" 
                value={rule} 
                onChange={e => {
                  const newRules = [...data.rules];
                  newRules[idx] = e.target.value;
                  onUpdate({ rules: newRules });
                }}
                className="flex-1 px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
              />
              <button 
                onClick={() => onUpdate({ rules: data.rules.filter((_, i) => i !== idx) })}
                className="px-3 text-slate-400 hover:text-red-500 transition-colors"
              >
                ×
              </button>
            </div>
          ))}
          <button 
            onClick={() => onUpdate({ rules: [...data.rules, ''] })}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 mt-2"
          >
            + Add New Behavioral Rule
          </button>
        </div>
      </section>

      {/* Output Configuration */}
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
          <FileCode size={20} className="text-indigo-500" />
          Response Engineering
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Format</label>
            <select 
              value={data.outputFormat}
              onChange={e => onUpdate({ outputFormat: e.target.value as any })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
            >
              <option value="markdown">Markdown</option>
              <option value="json">JSON (Structured)</option>
              <option value="text">Plain Text</option>
            </select>
          </div>
          {data.outputFormat === 'json' && (
            <div className="space-y-1 col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase">JSON Schema</label>
              <textarea 
                value={data.outputSchema}
                onChange={e => onUpdate({ outputSchema: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 bg-slate-900 text-emerald-400 border border-slate-800 rounded-lg font-mono text-xs"
                placeholder='{ "type": "object", ... }'
              />
            </div>
          )}
        </div>
      </section>
      
      {/* Model Parameters */}
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
          <Sliders size={20} className="text-indigo-500" />
          Model Optimization
        </h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase">Temperature</label>
              <span className="text-xs font-mono text-indigo-600">{data.modelConfig.temperature}</span>
            </div>
            <input 
              type="range" min="0" max="2" step="0.1" 
              value={data.modelConfig.temperature}
              onChange={e => onUpdate({ modelConfig: { ...data.modelConfig, temperature: parseFloat(e.target.value) } })}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase">Top P</label>
              <span className="text-xs font-mono text-indigo-600">{data.modelConfig.topP}</span>
            </div>
            <input 
              type="range" min="0" max="1" step="0.01" 
              value={data.modelConfig.topP}
              onChange={e => onUpdate({ modelConfig: { ...data.modelConfig, topP: parseFloat(e.target.value) } })}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">Max Output Tokens</label>
            <input 
              type="number" 
              value={data.modelConfig.maxTokens}
              onChange={e => onUpdate({ modelConfig: { ...data.modelConfig, maxTokens: parseInt(e.target.value) } })}
              className="w-full px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Editor;
