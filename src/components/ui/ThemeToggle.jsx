import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full flex items-center justify-center overflow-hidden hover:bg-bg-elevated transition-colors border border-border"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{
          rotateX: theme === 'dark' ? 0 : 180,
          opacity: theme === 'dark' ? 1 : 0
        }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="absolute"
      >
        <Moon className="w-5 h-5 text-accent-cyan" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{
          rotateX: theme === 'light' ? 0 : -180,
          opacity: theme === 'light' ? 1 : 0
        }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="absolute"
      >
        <Sun className="w-5 h-5 text-accent-amber" />
      </motion.div>
    </button>
  );
};
