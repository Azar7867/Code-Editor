import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'relative inline-flex items-center justify-center px-4 py-2 font-medium transition-all duration-300 rounded-md overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-cyan to-accent-violet text-white hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]',
    ghost: 'bg-transparent border border-border hover:border-accent-cyan/50 hover:bg-accent-cyan/10 text-text-primary',
    danger: 'bg-error/20 text-error hover:bg-error hover:text-white border border-error/50',
    panel: 'bg-bg-elevated hover:bg-accent-cyan/20 text-text-primary text-sm w-full justify-start text-left h-auto min-h-[2.5rem] py-2 whitespace-normal break-words'
  };

  return (
    <motion.button
      whileHover={variant !== 'panel' ? { scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
