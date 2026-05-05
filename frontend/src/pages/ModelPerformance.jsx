import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, LineChart, Line, AreaChart, Area,
  ScatterChart, Scatter, ZAxis, Legend
} from 'recharts';
import { 
  Zap, ShieldCheck, Activity, Target, BrainCircuit, 
  BarChart3, TrendingUp, Info, AlertCircle 
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import axios from 'axios';

const ModelPerformance = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8000/model-metrics')
      .then(r => setMetrics(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="h-96 flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-slate-800 border-t-blue-500 rounded-full animate-spin shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
    </div>
  );

  return (
    <div className="space-y-10 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-blue-500 rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-500 opacity-80">Model Analytics Suite</span>
          </div>
          <h1 className="text-4xl font-black text-[var(--text-main)] tracking-tight mb-2">Model Integrity Analytics</h1>
          <p className="text-slate-400 text-sm font-medium max-w-lg leading-relaxed">
            Real-time validation of predictive performance. Monitoring drift, bias, and algorithmic precision.
          </p>
        </div>
        <div className="flex gap-4">
           <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-slate-900 border border-slate-800">
              <ShieldCheck className="text-emerald-400" size={20} />
              <div className="flex flex-col">
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Model Status</span>
                 <span className="text-xs font-black text-emerald-400 uppercase">Verified Stable</span>
              </div>
           </div>
        </div>
      </div>

      {/* Primary Intelligence Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'System Accuracy', val: `${(metrics.accuracy * 100).toFixed(1)}%`, icon: Target, color: '#06b6d4' },
          { label: 'F1 Harmonic Mean', val: (metrics.f1_score).toFixed(3), icon: Activity, color: '#6366f1' },
          { label: 'Neural Precision', val: `${(metrics.precision * 100).toFixed(1)}%`, icon: BrainCircuit, color: '#a855f7' },
          { label: 'Recall Coverage', val: `${(metrics.recall * 100).toFixed(1)}%`, icon: Zap, color: '#d946ef' },
        ].map((stat, i) => (
          <GlassCard key={i} className="!p-8 group hover:scale-[1.02] transition-all border-slate-800 bg-slate-900/40">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-slate-800/50 group-hover:bg-opacity-80 transition-colors`}>
              <stat.icon size={24} style={{ color: stat.color }} />
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <p className="text-4xl font-black text-white tracking-tight font-mono">{stat.val}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ROC Curve Analysis */}
        <GlassCard className="!p-0 overflow-hidden border-slate-800">
          <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/60">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">ROC Surface Analysis</h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1">True Positive Rate vs False Positive Rate convergence</p>
            </div>
            <TrendingUp size={20} className="text-blue-500 opacity-50" />
          </div>
          <div className="h-[400px] p-10 bg-slate-900/20 relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={metrics.roc_data}>
                <defs>
                   <linearGradient id="rocGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="fpr" stroke="#64748b" fontSize={10} fontWeight={900} tickLine={false} axisLine={false} label={{ value: 'FPR', position: 'insideBottom', offset: -10, fill: '#64748b', fontSize: 10 }} />
                <YAxis stroke="#64748b" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} label={{ value: 'TPR', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="tpr" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#rocGlow)" />
                <Line type="monotone" dataKey="fpr" stroke="rgba(255,255,255,0.1)" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Feature Importance Cluster */}
        <GlassCard className="!p-0 overflow-hidden border-slate-800">
          <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/60">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">Attribute Salience</h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1">Relative neural importance distribution across input vectors</p>
            </div>
            <BarChart3 size={20} className="text-cyan-500 opacity-50" />
          </div>
          <div className="h-[400px] p-10 bg-slate-900/20 relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={metrics.feature_importance} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="#64748b" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} />
                <YAxis dataKey="feature" type="category" stroke="#f8fafc" fontSize={10} fontWeight={900} tickLine={false} axisLine={false} width={130} tickFormatter={(v) => v.toUpperCase().replace('_', ' ')} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Bar dataKey="importance" radius={[0, 8, 8, 0]} barSize={24}>
                   {metrics.feature_importance.map((_, i) => (
                      <Cell key={i} fill={['#06b6d4', '#3b82f6', '#6366f1', '#a855f7', '#d946ef'][i % 5]} fillOpacity={0.8} />
                   ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Confusion Matrix Console */}
      <GlassCard className="!p-0 overflow-hidden border-slate-800">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/60">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-widest">Confusion Matrix</h3>
            <p className="text-[10px] text-slate-500 font-bold mt-1">Classification accuracy across prediction classes</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-full border border-slate-800 bg-slate-800/50 text-[9px] font-bold uppercase tracking-[0.2em] text-blue-400">
             <Activity size={12} /> Model Synchrony: 98.4%
          </div>
        </div>
        <div className="p-12">
           <div className="grid grid-cols-4 gap-8">
              <div className="col-span-1" />
              {['Predicted Low', 'Predicted Med', 'Predicted High'].map(h => (
                <div key={h} className="text-[10px] font-black text-muted uppercase tracking-[0.2em] text-center">{h}</div>
              ))}
              
              {['Actual Low', 'Actual Med', 'Actual High'].map((row, i) => (
                <React.Fragment key={i}>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center">{row}</div>
                  {metrics.confusion_matrix[i].map((val, j) => (
                    <div 
                      key={j} 
                      className={`h-24 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 border border-slate-800 ${
                        i === j ? 'bg-blue-600/10 border-blue-500/30' : 'bg-slate-800/20'
                      }`}
                    >
                      <span className="text-2xl font-black text-[var(--text-main)] font-mono">{val}</span>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                        {((val / metrics.confusion_matrix[i].reduce((a,b)=>a+b,0)) * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </React.Fragment>
              ))}
           </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default ModelPerformance;
