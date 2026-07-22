import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'sky' | 'blue' | 'indigo' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'glass';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'sky',
  size = 'md',
  icon,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs font-medium gap-1.5',
  };

  const variantStyles = {
    sky: 'bg-sky-100/90 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border border-sky-300/50 dark:border-sky-800/60',
    blue: 'bg-blue-100/90 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-300/50 dark:border-blue-800/60',
    indigo: 'bg-indigo-100/90 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-300/50 dark:border-indigo-800/60',
    cyan: 'bg-cyan-100/90 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border border-cyan-300/50 dark:border-cyan-800/60',
    emerald: 'bg-emerald-100/90 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300/50 dark:border-emerald-800/60',
    amber: 'bg-amber-100/90 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300/50 dark:border-amber-800/60',
    rose: 'bg-rose-100/90 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-300/50 dark:border-rose-800/60',
    glass: 'bg-white/50 dark:bg-slate-900/60 backdrop-blur-md text-slate-700 dark:text-sky-200 border border-white/60 dark:border-sky-500/20 shadow-xs',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap transition-colors ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
