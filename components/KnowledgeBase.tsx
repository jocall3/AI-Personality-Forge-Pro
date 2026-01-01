
import React from 'react';
import { RetrievalAugmentedGenerationConfig, VectorDBType, RAGStrategy } from '../types';
import { Database, Link, Plus, CheckCircle2, AlertCircle } from 'lucide-react';

interface KnowledgeBaseProps {
  data: RetrievalAugmentedGenerationConfig;
  onUpdate: (val: RetrievalAugmentedGenerationConfig) => void;
}

const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({ data, onUpdate }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
            <Database size={20} className="text-indigo-500" />
            RAG Engine Configuration
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Enable RAG</span>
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
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Vector Database</label>
              <select 
                value={data.vectorDbType} 
                onChange={e => onUpdate({ ...data, vectorDbType: e.target.value as VectorDBType })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="pinecone">Pinecone</option>
                <option value="weaviate">Weaviate</option>
                <option value="chroma">Chroma DB</option>
                <option value="milvus">Milvus</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Retrieval Strategy</label>
              <select 
                value={data.ragStrategy} 
                onChange={e => onUpdate({ ...data, ragStrategy: e.target.value as RAGStrategy })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="simple">Simple Top-K</option>
                <option value="hierarchical">Hierarchical</option>
                <option value="fusion">Fusion Rank</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Embedding Model</label>
              <input 
                type="text" 
                value={data.embeddingModel} 
                onChange={e => onUpdate({ ...data, embeddingModel: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Collection / Index Name</label>
              <input 
                type="text" 
                value={data.collectionName} 
                onChange={e => onUpdate({ ...data, collectionName: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
            <Database size={32} className="mx-auto opacity-20 mb-2" />
            <p className="text-sm">RAG is currently disabled. Toggle the switch above to connect external knowledge.</p>
          </div>
        )}
      </section>

      {data.enabled && (
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Link size={20} className="text-indigo-500" />
              Ingestion Pipelines
            </h3>
            <button className="text-xs font-bold px-3 py-1.5 bg-indigo-600 text-white rounded-md flex items-center gap-1 hover:bg-indigo-700 transition-all">
              <Plus size={14} /> Add Source
            </button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Internal Wiki - Confluence', status: 'Connected', docs: 1422 },
              { name: 'Technical Docs - S3', status: 'Syncing', docs: 850 },
            ].map((source, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
                    <Database size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{source.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{source.docs} documents processed</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${source.status === 'Connected' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600 animate-pulse'}`}>
                    {source.status === 'Connected' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
                    {source.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default KnowledgeBase;
