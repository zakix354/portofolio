import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-slate-700 dark:text-sky-200 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3 text-sky-500 dark:text-sky-400 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`w-full rounded-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-sky-200/80 dark:border-sky-500/20 px-3.5 py-2.5 text-sm text-slate-900 dark:text-sky-50 placeholder-slate-400 dark:placeholder-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-transparent transition-all ${
            icon ? 'pl-10' : ''
          } ${error ? 'border-rose-500 focus:ring-rose-500' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 font-medium">{error}</p>}
    </div>
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-xs font-semibold text-slate-700 dark:text-sky-200 mb-1.5"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`w-full rounded-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-sky-200/80 dark:border-sky-500/20 px-3.5 py-2.5 text-sm text-slate-900 dark:text-sky-50 placeholder-slate-400 dark:placeholder-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-transparent transition-all resize-y min-h-[100px] ${
          error ? 'border-rose-500 focus:ring-rose-500' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-rose-500 font-medium">{error}</p>}
    </div>
  );
};
