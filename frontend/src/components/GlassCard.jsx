import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', animate = true }) => {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 10 } : false}
      whileInView={animate ? { opacity: 1, y: 0 } : false}
      viewport={{ once: true }}
      className={`glass-card ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
