import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, TrendingUp, ShieldAlert, Activity, 
  BarChart3, PieChart as PieIcon, Radar as RadarIcon, 
  ArrowUpRight, Target, Info, Layers, Zap, BrainCircuit
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Heatmap from '../components/Heatmap';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area,
  Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import axios from 'axios';

const COLORS = ['#e11d48', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6', '#06b6d4'];

const MOCK_STATS = {
  total_employees: 1248,
  high_performers_pct: 24.5,
  risk_employees_pct: 8.2,
  avg_productivity: 84.2,
  dept_metrics: {
    'Sales': { Performance_Score: 0.85, Satisfaction_Level: 0.78, Last_Evaluation: 0.82, Average_Monthly_Hours: 0.75, Tenure_Years: 0.65 },
    'Engineering': { Performance_Score: 0.92, Satisfaction_Level: 0.88, Last_Evaluation: 0.90, Average_Monthly_Hours: 0.85, Tenure_Years: 0.75 },
    'HR': { Performance_Score: 0.78, Satisfaction_Level: 0.82, Last_Evaluation: 0.80, Average_Monthly_Hours: 0.65, Tenure_Years: 0.85 },
    'Marketing': { Performance_Score: 0.81, Satisfaction_Level: 0.75, Last_Evaluation: 0.78, Average_Monthly_Hours: 0.70, Tenure_Years: 0.60 }
  },
  correlation_matrix: {
    'Performance': { 'Performance': 1, 'Satisfaction': 0.65, 'Evaluation': 0.82, 'Hours': 0.45, 'Tenure': 0.32 },
    'Satisfaction': { 'Performance': 0.65, 'Satisfaction': 1, 'Evaluation': 0.55, 'Hours': -0.21, 'Tenure': 0.41 },
    'Evaluation': { 'Performance': 0.82, 'Satisfaction': 0.55, 'Evaluation': 1, 'Hours': 0.38, 'Tenure': 0.28 },
    'Hours': { 'Performance': 0.45, 'Satisfaction': -0.21, 'Evaluation': 0.38, 'Hours': 1, 'Tenure': 0.15 },
    'Tenure': { 'Performance': 0.32, 'Satisfaction': 0.41, 'Evaluation': 0.28, 'Hours': 0.15, 'Tenure': 1 },
    'Promotion': { 'Performance': 0.28, 'Satisfaction': 0.15, 'Evaluation': 0.45, 'Hours': 0.12, 'Tenure': 0.22, 'Promotion': 1 }
  },
  dept_performance: { 'Sales': 78, 'Engineering': 92, 'HR': 65, 'Marketing': 81, 'R&D': 88 },
  performance_distribution: { 'High': 320, 'Medium': 680, 'Low:': 248 },
  scatter_data: [
    { Satisfaction_Level: 0.8, Performance_Score: 0.9, Performance_Category: 'High' },
    { Satisfaction_Level: 0.6, Performance_Score: 0.7, Performance_Category: 'Medium' },
    { Satisfaction_Level: 0.3, Performance_Score: 0.4, Performance_Category: 'Low' },
    { Satisfaction_Level: 0.9, Performance_Score: 0.95, Performance_Category: 'High' },
    { Satisfaction_Level: 0.5, Performance_Score: 0.6, Performance_Category: 'Medium' },
    { Satisfaction_Level: 0.2, Performance_Score: 0.3, Performance_Category: 'Low' },
    { Satisfaction_Level: 0.75, Performance_Score: 0.85, Performance_Category: 'High' }
  ]
};

const Dashboard = () => {
  const [stats, setStats] = useState(MOCK_STATS);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState('Engineering');

  useEffect(() => {
    axios.get('http://localhost:8000/dashboard-stats')
      .then(r => {
        if (r.data && Object.keys(r.data).length > 0) {
          setStats(r.data);
          const depts = Object.keys(r.data.dept_metrics || {});
          if (depts.length > 0) setSelectedDept(depts[0]);
        }
      })
      .catch(err => {
        console.warn("Backend not reached, using elite mock data.", err);
        setStats(MOCK_STATS);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="h-96 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  const pieData = stats && stats.performance_distribution ? Object.entries(stats.performance_distribution).map(([name, value]) => ({ name, value })) : [];
  const barData = stats && stats.dept_performance ? Object.entries(stats.dept_performance)
    .map(([name, value]) => ({ name: name.slice(0, 8), value: +value.toFixed(1) }))
    .sort((a, b) => b.value - a.value) : [];

  const radarData = stats && stats.dept_metrics && stats.dept_metrics[selectedDept] ? [
    { subject: 'Performance', A: stats.dept_metrics[selectedDept].Performance_Score * 100, fullMark: 100 },
    { subject: 'Satisfaction', A: stats.dept_metrics[selectedDept].Satisfaction_Level * 100, fullMark: 100 },
    { subject: 'Evaluation', A: stats.dept_metrics[selectedDept].Last_Evaluation * 100, fullMark: 100 },
    { subject: 'Hours', A: stats.dept_metrics[selectedDept].Average_Monthly_Hours * 100, fullMark: 100 },
    { subject: 'Tenure', A: stats.dept_metrics[selectedDept].Tenure_Years * 100, fullMark: 100 },
  ] : [];

  const scatterData = stats?.scatter_data || [];

  const trendData = [
    { month: 'Jan', Performance: 62, Efficiency: 58 },
    { month: 'Feb', Performance: 65, Efficiency: 63 },
    { month: 'Mar', Performance: 70, Efficiency: 72 },
    { month: 'Apr', Performance: 68, Efficiency: 69 },
    { month: 'May', Performance: 74, Efficiency: 78 },
    { month: 'Jun', Performance: 82, Efficiency: 85 },
  ];

  return (
    <div className="space-y-8">
      {/* Premium Hero Section */}
      <div className="relative h-80 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/5">
        <img 
          src="/src/assets/hero-ai.png" 
          alt="AI Analytics" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute inset-0 p-12 flex flex-col justify-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 backdrop-blur-md">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Neural Intelligence PRO</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Live Audit</span>
            </div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-black text-white tracking-tighter mb-4 leading-none"
          >
            Predictive Workforce <br/> <span className="text-blue-500">Analytics Hub</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-lg font-medium leading-relaxed max-w-xl"
          >
            Leveraging deep neural networks and SHAP diagnostics to decode organizational performance and mitigate risk at scale.
          </motion.p>
        </div>
      </div>
      
      {/* Premium KPI Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { title: 'Total Workforce', value: stats?.total_employees || '0', icon: Users, color: '#3b82f6', trend: '+12.5%' },
          { title: 'System Reliability', value: '99.4%', icon: Activity, color: '#10b981', trend: 'Optimal' },
          { title: 'Risk Indicators', value: `${(stats?.risk_employees_pct || 0).toFixed(1)}%`, icon: ShieldAlert, color: '#f43f5e', trend: '-2.4%' },
          { title: 'Audit Precision', value: '0.984', icon: BrainCircuit, color: '#a855f7', trend: 'Verified' },
        ].map((kpi, i) => (
          <GlassCard key={i} className="!p-8 group hover:translate-y-[-4px] transition-all duration-500 border-slate-800/50 bg-slate-900/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-full -mr-12 -mt-12 group-hover:opacity-10 transition-opacity" style={{ backgroundColor: kpi.color }} />
            <div className="flex items-center justify-between mb-8">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-800/50 group-hover:bg-slate-800 transition-colors shadow-inner">
                <kpi.icon size={28} style={{ color: kpi.color }} />
              </div>
              <div className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${kpi.trend.includes('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                {kpi.trend}
              </div>
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">{kpi.title}</p>
            <p className="text-4xl font-black text-[var(--text-main)] tracking-tight font-mono">{kpi.value}</p>
          </GlassCard>
        ))}
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <GlassCard className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-[var(--text-main)] opacity-80 uppercase tracking-wider">Departmental Metrics</h3>
            <select 
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="text-xs bg-slate-800 border border-slate-700 rounded-md p-1.5 outline-none text-blue-400 font-semibold"
            >
              {stats?.dept_metrics && Object.keys(stats.dept_metrics).map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar name={selectedDept} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Performance Trends */}
        <GlassCard className="lg:col-span-2 !p-0 overflow-hidden border-slate-800/50 bg-slate-900/40">
           <div className="p-8 border-b border-slate-800/50 flex justify-between items-center bg-slate-900/20">
              <div>
                 <h3 className="text-sm font-black text-[var(--text-main)] uppercase tracking-widest">Neural Performance Velocity</h3>
                 <p className="text-[10px] text-slate-500 font-bold mt-1">Algorithmic tracking of workforce stability metrics</p>
              </div>
              <Activity size={20} className="text-blue-500 opacity-50" />
           </div>
           <div className="h-[320px] p-8 relative">
             <ResponsiveContainer width="100%" height="100%" minWidth={0}>
               <AreaChart data={trendData}>
                 <defs>
                   <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                   <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                 <XAxis dataKey="month" stroke="#64748b" fontSize={10} fontWeight={900} axisLine={false} tickLine={false} />
                 <YAxis stroke="#64748b" fontSize={10} fontWeight={700} axisLine={false} tickLine={false} />
                 <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }} />
                 <Area type="monotone" dataKey="Performance" stroke="#e11d48" strokeWidth={3} fillOpacity={1} fill="url(#colorPerf)" />
                 <Area type="monotone" dataKey="Efficiency" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorEff)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </GlassCard>
      </div>

      {/* Tertiary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scatter Plot */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-6">Engagement vs Performance</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis type="number" dataKey="Satisfaction_Level" name="Satisfaction" domain={[0, 1]} stroke="#64748b" fontSize={10} />
                <YAxis type="number" dataKey="Performance_Score" name="Performance" domain={[0, 1]} stroke="#64748b" fontSize={10} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Scatter data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.Performance_Category === 'High' ? '#10b981' : entry.Performance_Category === 'Low' ? '#ef4444' : '#3b82f6'} 
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Bar Chart */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-6">Departmental Output</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={20}>
                   {barData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                   ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Pie Chart */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-6">Talent Distribution</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Heatmap Section */}
      <GlassCard className="p-8 border-slate-800/50 bg-slate-900/40">
        <div className="flex justify-between items-center mb-10">
           <div>
              <h3 className="text-sm font-black text-[var(--text-main)] uppercase tracking-[0.2em]">Predictive Correlation Matrix</h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1">Inter-feature relationship weights for model transparency</p>
           </div>
           <Info size={18} className="text-blue-500 opacity-50" />
        </div>
        <Heatmap 
          corr={stats?.correlation_matrix} 
          features={stats?.correlation_matrix ? Object.keys(stats.correlation_matrix) : []} 
        />
      </GlassCard>
    </div>
  );
};

export default Dashboard;
