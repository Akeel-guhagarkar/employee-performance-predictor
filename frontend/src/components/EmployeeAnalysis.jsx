import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  X, User, Target, Award, Brain, Info, 
  Clock, CheckCircle2, AlertCircle, Zap, ShieldCheck
} from 'lucide-react';
import GlassCard from './GlassCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell 
} from 'recharts';
import axios from 'axios';

const EmployeeAnalysis = ({ employee, onClose }) => {
  if (!employee) return null;

  const { profile, shap: initialShap, recommendations } = employee;
  const [simulation, setSimulation] = useState({
    Satisfaction_Level: profile.Satisfaction_Level,
    Average_Monthly_Hours: profile.Average_Monthly_Hours,
    Last_Evaluation: profile.Last_Evaluation
  });
  const [simResult, setSimResult] = useState(null);
  const [simLoading, setSimLoading] = useState(false);

  // Process SHAP data
  const shapData = initialShap ? initialShap.feature_names.map((name, i) => ({
    name: name.replace('_', ' '),
    value: initialShap.values[i],
    abs: Math.abs(initialShap.values[i])
  })).sort((a, b) => b.abs - a.abs).slice(0, 8) : [];

  const handleSimulate = async () => {
    setSimLoading(true);
    try {
      const fullData = { ...profile, ...simulation };
      const res = await axios.post('http://localhost:8000/what-if', fullData);
      setSimResult(res.data);
    } catch (err) {
      console.error("Simulation error:", err);
    } finally {
      setSimLoading(false);
    }
  };

  const currentDisplayShap = simResult ? simResult.shap.feature_names.map((name, i) => ({
    name: name.replace('_', ' '),
    value: simResult.shap.values[i],
    abs: Math.abs(simResult.shap.values[i])
  })).sort((a, b) => b.abs - a.abs).slice(0, 8) : shapData;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col"
    >
      {/* Profile Header */}
      <div className="p-6 bg-slate-800/50 border-b border-slate-700 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900/50 hover:bg-slate-700 text-slate-400 transition-all"
        >
          <X size={16} />
        </button>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-blue-900/20">
            {profile.Name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white leading-tight">{profile.Name}</h3>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{profile.Employee_ID} • {profile.Department}</p>
            <div className="flex items-center gap-2 mt-2">
               <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                 profile.Performance_Category === 'High' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
               }`}>
                 {profile.Performance_Category} Performance
               </span>
               {profile.At_Risk === 1 && (
                 <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[9px] font-bold uppercase tracking-wider">
                    High Risk
                 </span>
               )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Core Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Evaluation', value: `${(profile.Last_Evaluation * 100).toFixed(0)}%`, icon: Target },
            { label: 'Satisfaction', value: `${(profile.Satisfaction_Level * 100).toFixed(0)}%`, icon: Award },
          ].map((stat, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-200">{stat.value}</span>
                <stat.icon size={14} className="text-blue-500" />
              </div>
            </div>
          ))}
        </div>

        {/* AI Insight - SHAP */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain size={16} className="text-blue-500" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Predictive Drivers</h4>
          </div>
          <div className="h-[200px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentDisplayShap} layout="vertical" margin={{ left: 0, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '10px' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
                  {currentDisplayShap.map((entry, index) => (
                    <Cell key={index} fill={entry.value > 0 ? '#10b981' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5">
             {currentDisplayShap.slice(0, 3).map((f, i) => (
               <div key={i} className="flex items-center justify-between text-[10px]">
                 <span className="text-slate-500">{f.name}</span>
                 <span className={`font-bold ${f.value > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {f.value > 0 ? '+' : ''}{(f.value * 100).toFixed(1)}%
                 </span>
               </div>
             ))}
          </div>
        </div>

        {/* What-If Simulator */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Simulation Hub</h4>
            </div>
          </div>
          
          <div className="space-y-4">
            {[
              { key: 'Satisfaction_Level', label: 'Satisfaction', min: 0, max: 1, step: 0.01 },
              { key: 'Average_Monthly_Hours', label: 'Monthly Hours', min: 90, max: 310, step: 1 },
              { key: 'Last_Evaluation', label: 'Evaluation Score', min: 0, max: 1, step: 0.01 },
            ].map(ctrl => (
              <div key={ctrl.key}>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-400 font-medium">{ctrl.label}</span>
                  <span className="text-blue-400 font-bold">{simulation[ctrl.key].toFixed(ctrl.step < 1 ? 2 : 0)}</span>
                </div>
                <input 
                  type="range" 
                  min={ctrl.min} 
                  max={ctrl.max} 
                  step={ctrl.step}
                  value={simulation[ctrl.key]}
                  onChange={(e) => setSimulation({ ...simulation, [ctrl.key]: parseFloat(e.target.value) })}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            ))}
            
            <button 
              onClick={handleSimulate}
              disabled={simLoading}
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-all mt-2 flex items-center justify-center gap-2"
            >
              {simLoading ? 'Calculating...' : 'Run Simulation'}
            </button>

            {simResult && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-4 border-t border-slate-800 mt-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Simulated Output:</span>
                  <span className={`text-xs font-bold ${simResult.prediction === 'High' ? 'text-emerald-400' : 'text-blue-400'}`}>
                    {simResult.prediction}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${simResult.confidence * 100}%` }}
                    className="h-full bg-blue-600"
                  />
                </div>
                <p className="text-[9px] text-slate-500 mt-2 text-center">Confidence: {(simResult.confidence * 100).toFixed(1)}%</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 size={16} className="text-emerald-500" />
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">AI Action Plan</h4>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-800/40 border-l-2 border-l-blue-500">
                <p className="text-[11px] font-bold text-slate-200">{rec.title}</p>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{rec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeAnalysis;
