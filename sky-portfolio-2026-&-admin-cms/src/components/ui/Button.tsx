import React from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden select-none';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25 dark:shadow-sky-500/15 border border-sky-400/30 active:scale-[0.98]',
    secondary:
      'bg-sky-100/80 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 hover:bg-sky-200/80 dark:hover:bg-sky-900/80 border border-sky-200/60 dark:border-sky-800/60 active:scale-[0.98]',
    outline:
      'bg-transparent border border-sky-400/40 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 hover:bg-sky-50/80 dark:hover:bg-sky-900/30 active:scale-[0.98]',
    glass:
      'bg-white/40 dark:bg-slate-900/50 backdrop-blur-md border border-white/60 dark:border-sky-500/20 text-slate-800 dark:text-sky-100 hover:bg-white/60 dark:hover:bg-slate-800/60 shadow-sm active:scale-[0.98]',
    danger:
      'bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white shadow-md shadow-rose-500/20 active:scale-[0.98]',
    ghost:
      'bg-transparent text-slate-700 dark:text-sky-200 hover:bg-sky-100/50 dark:hover:bg-sky-900/40 active:scale-[0.98]',
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...(props as any)}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      <span>{children}</span>
    </motion.button>
  );
};
