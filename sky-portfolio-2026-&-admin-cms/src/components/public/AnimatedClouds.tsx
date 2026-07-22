import React from 'react';
import { motion } from 'motion/react';

export const AnimatedClouds: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40 dark:opacity-20 select-none">
      {/* Floating Cloud 1 */}
      <motion.div
        animate={{
          x: ['-10%', '110%'],
          y: [0, -10, 0],
        }}
        transition={{
          x: { duration: 45, repeat: Infinity, ease: 'linear' },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[12%] left-0 w-80 h-28 blur-md"
      >
        <svg viewBox="0 0 200 100" className="w-full h-full fill-sky-200/60 dark:fill-sky-800/40">
          <path d="M 20 80 A 25 25 0 0 1 50 40 A 35 35 0 0 1 110 30 A 30 30 0 0 1 160 50 A 20 20 0 0 1 180 80 Z" />
        </svg>
      </motion.div>

      {/* Floating Cloud 2 */}
      <motion.div
        animate={{
          x: ['110%', '-20%'],
          y: [0, 15, 0],
        }}
        transition={{
          x: { duration: 55, repeat: Infinity, ease: 'linear' },
          y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[28%] right-0 w-96 h-32 blur-lg"
      >
        <svg viewBox="0 0 200 100" className="w-full h-full fill-blue-200/50 dark:fill-indigo-800/30">
          <path d="M 10 70 A 20 20 0 0 1 40 40 A 30 30 0 0 1 100 25 A 35 35 0 0 1 160 45 A 25 25 0 0 1 190 70 Z" />
        </svg>
      </motion.div>

      {/* Floating Cloud 3 */}
      <motion.div
        animate={{
          x: ['-15%', '105%'],
          y: [0, -8, 0],
        }}
        transition={{
          x: { duration: 38, repeat: Infinity, ease: 'linear', delay: 10 },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[55%] left-0 w-72 h-24 blur-md"
      >
        <svg viewBox="0 0 200 100" className="w-full h-full fill-cyan-200/50 dark:fill-cyan-800/30">
          <path d="M 15 75 A 22 22 0 0 1 45 45 A 32 32 0 0 1 105 32 A 28 28 0 0 1 155 52 A 22 22 0 0 1 185 75 Z" />
        </svg>
      </motion.div>
    </div>
  );
};
