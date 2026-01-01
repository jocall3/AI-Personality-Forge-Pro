
import React from 'react';
import { AdvancedSystemPrompt } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Activity, Clock, Database, Zap, TrendingUp, AlertCircle } from 'lucide-react';

interface AnalyticsProps {
  personality: AdvancedSystemPrompt;
}

const MOCK_USAGE = [
  { time: '10:00', tokens: 400, cost: 0.02 },
  { time: '11:00', tokens: 1200, cost: 0.06 },
  { time: '12:00', tokens: 800, cost: 0.04 },
  { time: '13:00', tokens: 3400, cost: 0.17 },
  { time: '14:00', tokens: 2100, cost: 0.11 },
  { time: '15:00', tokens: 4500, cost: 0.22 },
  { time: '16:00', tokens: 3000, cost: 0.15 },
];

const MOCK_PERFORMANCE = [
  { label: 'Latency', value: 85, color: '#6366f1' },
  { label: 'Consistency', value: 92, color: '#8b5cf6' },
  { label: 'Safety', value: 98, color: '#10b981' },
  { label: 'Relevance', value: 88, color: '#f59e0b' },
];

const Analytics: React.FC<AnalyticsProps> = ({ personality }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Zap, label: 'Avg Latency', val: '1.2s', delta: '-12%', color: 'indigo' },
          { icon: Database, label: 'Tokens Used', val: '42.8k', delta: '+5%', color: 'blue' },
          { icon: Activity, label: 'Req/Hour', val: '142', delta: '+22%', color: 'emerald' },
          { icon: Clock, label: 'Uptime', val: '99.9%', delta: 'stable', color: 'rose' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${stat.color}-50 text-${stat.color}-600 rounded-lg`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${stat.delta.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {stat.delta}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-black text-slate-800 tracking-tight">{stat.val}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Token Usage Chart */}
        <div className="col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-indigo-500" />
              Token Consumption (24h)
            </h3>
            <select className="text-xs font-bold bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
              <option>Today</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_USAGE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Line type="monotone" dataKey="tokens" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quality Score */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6">
            <Activity size={18} className="text-indigo-500" />
            Performance Metrics
          </h3>
          <div className="flex-1 space-y-6">
            {MOCK_PERFORMANCE.map((metric, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>{metric.label}</span>
                  <span style={{ color: metric.color }}>{metric.value}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000" 
                    style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-3 bg-indigo-50 rounded-lg flex gap-3">
            <AlertCircle size={18} className="text-indigo-600 shrink-0" />
            <p className="text-[10px] leading-relaxed text-indigo-700 font-medium">
              Recommendation: Model performance for <b>{personality.name}</b> is within optimal bounds. Suggest slight temperature reduction to improve Consistency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
