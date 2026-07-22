import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  id?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  id,
}) => {
  return (
    <motion.div
      id={id}
      whileHover={hoverEffect ? { y: -4, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl bg-white/80 dark:bg-[#070d19]/90 backdrop-blur-md border border-sky-100 dark:border-sky-500/25 shadow-xl shadow-sky-500/5 dark:shadow-[0_0_25px_rgba(14,165,233,0.08)] hover:border-sky-400/50 dark:hover:border-cyan-400/60 transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-48 h-48 rounded-full bg-sky-400/10 dark:bg-cyan-400/15 blur-2xl" />
      {children}
    </motion.div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return <div className={`p-4 border-b border-sky-100 dark:border-sky-900/40 ${className}`}>{children}</div>;
};

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return <h3 className={`text-sm font-extrabold text-slate-900 dark:text-sky-50 ${className}`}>{children}</h3>;
};

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return <p className={`text-xs text-slate-500 dark:text-sky-300 mt-0.5 ${className}`}>{children}</p>;
};

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return <div className={`p-4 ${className}`}>{children}</div>;
};
