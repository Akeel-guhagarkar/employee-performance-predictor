import React from 'react';
import { motion } from 'framer-motion';

const ShapWaterfall = ({ shapData }) => {
  if (!shapData) return null;

  const { values, feature_names, base_value } = shapData;
  
  // Combine and sort by absolute value
  const features = values.map((val, i) => ({
    name: feature_names[i],
    value: val
  })).sort((a, b) => Math.abs(b.value) - Math.abs(a.value)).slice(0, 8);

  const maxVal = Math.max(...features.map(f => Math.abs(f.value)));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Feature Impact (SHAP)</span>
        <span className="text-xs text-primary-400 font-medium italic">Higher values = more influence on prediction</span>
      </div>
      
      <div className="space-y-3">
        {features.map((feature, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">{feature.name.replace('cat__', '').replace('num__', '')}</span>
              <span className={feature.value >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                {feature.value >= 0 ? '+' : ''}{feature.value.toFixed(3)}
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
              <div className="flex-1 flex justify-end">
                {feature.value < 0 && (
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(Math.abs(feature.value) / maxVal) * 100}%` }}
                    className="h-full bg-gradient-to-l from-rose-500 to-rose-400 rounded-l-full shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                  />
                )}
              </div>
              <div className="flex-1">
                {feature.value >= 0 && (
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(Math.abs(feature.value) / maxVal) * 100}%` }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-r-full shadow-[0_0_8px_rgba(16,185,129,0.4)]"
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShapWaterfall;
