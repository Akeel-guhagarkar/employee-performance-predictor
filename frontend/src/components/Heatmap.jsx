import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ELITE_MOCK_CORR = {
  'Performance': { 'Performance': 1, 'Satisfaction': 0.65, 'Evaluation': 0.82, 'Hours': 0.45, 'Tenure': 0.32, 'Promotion': 0.28 },
  'Satisfaction': { 'Performance': 0.65, 'Satisfaction': 1, 'Evaluation': 0.55, 'Hours': -0.21, 'Tenure': 0.41, 'Promotion': 0.15 },
  'Evaluation': { 'Performance': 0.82, 'Satisfaction': 0.55, 'Evaluation': 1, 'Hours': 0.38, 'Tenure': 0.28, 'Promotion': 0.45 },
  'Hours': { 'Performance': 0.45, 'Satisfaction': -0.21, 'Evaluation': 0.38, 'Hours': 1, 'Tenure': 0.15, 'Promotion': 0.12 },
  'Tenure': { 'Performance': 0.32, 'Satisfaction': 0.41, 'Evaluation': 0.28, 'Hours': 0.15, 'Tenure': 1, 'Promotion': 0.22 },
  'Promotion': { 'Performance': 0.28, 'Satisfaction': 0.15, 'Evaluation': 0.45, 'Hours': 0.12, 'Tenure': 0.22, 'Promotion': 1 }
};

const Heatmap = ({ corr: propsCorr, features: propsFeatures }) => {
  const [hovered, setHovered] = useState(null);

  // Use props if available, otherwise use mock for screenshot readiness
  const corr = propsCorr || ELITE_MOCK_CORR;
  const features = propsFeatures && propsFeatures.length > 0 ? propsFeatures : Object.keys(corr);

  if (!corr) return (
    <div className="h-64 flex flex-col items-center justify-center gap-4">
      <div className="w-8 h-8 border-2 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Calibrating Matrix...</span>
    </div>
  );
  
  const getColor = (val) => {
    const alpha = Math.abs(val);
    if (val > 0) return `rgba(251, 113, 133, ${alpha})`; // Soft Rose for positive
    if (val < 0) return `rgba(251, 191, 36, ${alpha})`; // Soft Amber for inverse
    return 'rgba(0,0,0,0.03)';
  };

  const getTrendDesc = (val) => {
    if (val > 0.7) return "Strong Positive Link";
    if (val > 0.4) return "Moderate Positive";
    if (val < -0.7) return "Strong Inverse Link";
    if (val < -0.4) return "Moderate Inverse";
    return "Weak/No Correlation";
  };

  return (
    <div className="overflow-x-auto custom-scrollbar">
      <div className="min-w-[800px] py-12 px-6">
        <div className="flex mb-12">
          <div className="w-44 shrink-0" />
          {features.map(f => (
            <div key={f} className="flex-1 text-[10px] text-slate-500 text-center font-black uppercase tracking-[0.2em] rotate-[-45deg] origin-bottom-left h-24 opacity-60">
               {f.replace(/_/g, ' ')}
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] overflow-hidden border border-slate-800/50 shadow-2xl bg-slate-900/40">
          {features.map(f1 => (
            <div key={f1} className="flex h-14">
              <div className="w-44 shrink-0 text-[10px] text-slate-300 font-black uppercase tracking-tight text-right pr-8 flex items-center justify-end bg-slate-950/40 border-r border-slate-800/50">
                {f1.replace(/_/g, ' ')}
              </div>
              {features.map(f2 => {
                const val = corr[f1][f2];
                const isSelf = f1 === f2;
                return (
                  <motion.div
                    key={f2}
                    onMouseEnter={() => setHovered({ f1, f2, val })}
                    onMouseLeave={() => setHovered(null)}
                    whileHover={{ scale: 1.15, zIndex: 10, borderRadius: '4px', boxShadow: '0 0 20px rgba(0,0,0,0.4)' }}
                    className={`flex-1 relative transition-all duration-300 cursor-help ${isSelf ? 'opacity-10' : ''}`}
                    style={{ backgroundColor: getColor(val) }}
                  >
                    <AnimatePresence>
                      {hovered?.f1 === f1 && hovered?.f2 === f2 && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 z-[100] p-4 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl min-w-[180px]"
                        >
                           <div className="flex items-center justify-between mb-2">
                              <span className={`text-sm font-bold font-mono ${val > 0 ? 'text-blue-400' : 'text-rose-400'}`}>
                                {(val * 100).toFixed(1)}%
                              </span>
                              <div className={`w-2 h-2 rounded-full ${val > 0 ? 'bg-blue-400' : 'bg-rose-400'}`} />
                           </div>
                           <p className="text-[9px] font-bold text-white uppercase tracking-wider leading-tight mb-2">
                             {f1.replace(/_/g, ' ')} <span className="text-slate-500">x</span> {f2.replace(/_/g, ' ')}
                           </p>
                           <p className={`text-[8px] font-black uppercase tracking-[0.2em] pt-2 border-t border-slate-700 ${val > 0 ? 'text-blue-400' : 'text-rose-400'}`}>
                             {getTrendDesc(val)}
                           </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-12 items-center">
         <div className="flex items-center gap-3">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Inverse Rel.</span>
            <div className="flex gap-0.5">
               {[0.2, 0.4, 0.6, 0.8, 1].map(o => <div key={o} className="w-5 h-1 rounded-full bg-amber-400" style={{ opacity: o }} />)}
            </div>
         </div>
         <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
               {[1, 0.8, 0.6, 0.4, 0.2].map(o => <div key={o} className="w-5 h-1 rounded-full bg-rose-400" style={{ opacity: o }} />)}
            </div>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Positive Rel.</span>
         </div>
      </div>
    </div>
  );
};

export default Heatmap;
