import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

const useCounter = (end, duration = 1000, decimals = 1) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(decimals)));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, decimals]);

  return count;
};

const KPICard = ({ title, value, icon: Icon, trend, color = 'blue', suffix = '', decimals = 1 }) => {
  const animated = useCounter(value, 800, decimals);
  
  const colors = {
    blue: 'text-blue-600 bg-blue-50 dark:bg-blue-900/10',
    emerald: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10',
    purple: 'text-purple-600 bg-purple-50 dark:bg-purple-900/10',
    rose: 'text-rose-600 bg-rose-50 dark:bg-rose-900/10',
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-lg ${colors[color] || colors.blue}`}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
      <div>
        <p className="text-xs font-medium text-tertiary uppercase tracking-wider mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <h3 className="text-2xl font-bold text-primary">
            {animated.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
          </h3>
          <span className="text-sm font-medium text-tertiary">{suffix}</span>
        </div>
      </div>
      <div className="mt-4 h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '70%' }}
          transition={{ duration: 1 }}
          className={`h-full rounded-full ${color === 'blue' ? 'bg-blue-600' : color === 'emerald' ? 'bg-emerald-600' : color === 'purple' ? 'bg-purple-600' : 'bg-rose-600'}`}
        />
      </div>
    </GlassCard>
  );
};

export default KPICard;
