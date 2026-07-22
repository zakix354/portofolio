import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, CloudSun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.js';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative p-2.5 rounded-xl bg-white/50 dark:bg-slate-900/60 backdrop-blur-md border border-sky-200/80 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all shadow-xs cursor-pointer group"
      aria-label="Toggle Sky Theme"
      title={theme === 'dark' ? 'Switch to Sky Day Mode' : 'Switch to Aurora Night Mode'}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {theme === 'dark' ? (
          <Moon className="w-5 h-5 text-sky-300 transition-transform duration-300 group-hover:rotate-12" />
        ) : (
          <CloudSun className="w-5 h-5 text-sky-600 transition-transform duration-300 group-hover:rotate-12" />
        )}
      </div>
    </motion.button>
  );
};
