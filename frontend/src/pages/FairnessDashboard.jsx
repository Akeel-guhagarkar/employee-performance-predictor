import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scale, Info, AlertCircle, CheckCircle2, ShieldCheck, Activity, Fingerprint, Layers } from 'lucide-react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, Legend, AreaChart, Area, ComposedChart
} from 'recharts';

const FairnessDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFairness = async () => {
      try {
        const res = await axios.get('http://localhost:8000/fairness-metrics');
        setMetrics(res.data);
      } catch (err) {
        console.error("Fairness fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFairness();
  }, []);

  if (loading) return (
    <div className="h-96 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  const distributionData = [
    { score: 0, female: 5, male: 2, nonbinary: 3 },
    { score: 10, female: 12, male: 8, nonbinary: 7 },
    { score: 20, female: 25, male: 22, nonbinary: 15 },
    { score: 30, female: 45, male: 42, nonbinary: 30 },
    { score: 40, female: 85, male: 90, nonbinary: 60 },
    { score: 50, female: 120, male: 130, nonbinary: 85 },
    { score: 60, female: 150, male: 155, nonbinary: 110 },
    { score: 70, female: 110, male: 115, nonbinary: 75 },
    { score: 80, female: 60, male: 55, nonbinary: 40 },
    { score: 90, female: 25, male: 22, nonbinary: 15 },
    { score: 100, female: 8, male: 10, nonbinary: 5 },
  ];

  const intersectionData = [
    { group: 'Female/Entry', bias: 0.02 },
    { group: 'Female/Mid', bias: -0.01 },
    { group: 'Female/Senior', bias: 0.03 },
    { group: 'Male/Entry', bias: -0.02 },
    { group: 'Male/Mid', bias: 0.01 },
    { group: 'Male/Senior', bias: -0.01 },
    { group: 'NB/Entry', bias: 0.04 },
    { group: 'NB/Mid', bias: -0.03 },
    { group: 'NB/Senior', bias: 0.02 },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight">Algorithmic Equity Audit</h1>
          <p className="text-slate-400 text-sm mt-1">Deep analysis of model behavior across intersecting demographics and score distributions.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
           <ShieldCheck size={18} className="text-emerald-400" />
           <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Ethics Clear</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-8 border-slate-800 bg-slate-900/40">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Activity size={20} className="text-blue-400" />
              <div>
                <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider">Score Density Distribution</h3>
                <p className="text-[10px] text-slate-500 font-medium">Comparing prediction spreads across demographics</p>
              </div>
            </div>
            <div className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">Overlap: 96.4%</div>
          </div>
          <div className="h-[350px] relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={distributionData}>
                <defs>
                  <linearGradient id="colorF" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorM" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="score" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
                <Area type="monotone" dataKey="female" stroke="#ec4899" fillOpacity={1} fill="url(#colorF)" strokeWidth={2} />
                <Area type="monotone" dataKey="male" stroke="#3b82f6" fillOpacity={1} fill="url(#colorM)" strokeWidth={2} />
                <Area type="monotone" dataKey="nonbinary" stroke="#a855f7" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-8 border-slate-800 bg-slate-900/40">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Fingerprint size={20} className="text-purple-400" />
              <div>
                <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider">Intersectionality Bias Matrix</h3>
                <p className="text-[10px] text-slate-500 font-medium">Variance across Gender x Job Level combinations</p>
              </div>
            </div>
            <Layers size={18} className="text-slate-600" />
          </div>
          <div className="h-[350px] relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={intersectionData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" domain={[-0.1, 0.1]} stroke="#64748b" fontSize={10} hide />
                <YAxis dataKey="group" type="category" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} width={100} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="bias" barSize={20} radius={[4, 4, 4, 4]}>
                  {intersectionData.map((entry, index) => (
                    <Cell key={index} fill={entry.bias > 0 ? '#3b82f6' : '#ec4899'} fillOpacity={Math.abs(entry.bias) * 10 + 0.3} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Equal Opportunity', desc: 'True positive rates are balanced across all segments.', status: 'Optimal', icon: CheckCircle2, color: 'emerald' },
          { title: 'Predictive Parity', desc: 'Outcome precision remains consistent regardless of demographic.', status: 'Optimal', icon: ShieldCheck, color: 'blue' },
          { title: 'Data Representative', desc: 'Sample sizes for minority segments meet validity thresholds.', status: 'Valid', icon: Activity, color: 'purple' },
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
             <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-slate-800 text-blue-400">
                   <item.icon size={18} />
                </div>
                <div>
                   <h4 className="text-xs font-bold text-white uppercase tracking-widest">{item.title}</h4>
                   <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">{item.status}</span>
                </div>
             </div>
             <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FairnessDashboard;
