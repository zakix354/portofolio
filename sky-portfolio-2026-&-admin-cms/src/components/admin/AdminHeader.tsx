import React from 'react';
import { Shield, Users, Bell, Sparkles } from 'lucide-react';
import { ThemeToggle } from '../layout/ThemeToggle.js';
import { Badge } from '../ui/Badge.js';

interface AdminHeaderProps {
  title: string;
  totalVisitors: number;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ title, totalVisitors }) => {
  return (
    <header className="sticky top-0 z-20 px-6 py-4 bg-white/70 dark:bg-[#111827]/80 backdrop-blur-xl border-b border-sky-200/80 dark:border-sky-500/20 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-sky-50">{title}</h1>
        <p className="text-xs text-slate-500 dark:text-sky-300/70">
          Sky Portfolio Control Center & System Analytics 2026
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Live Visitor Stats Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-100/80 dark:bg-sky-950/80 border border-sky-200/80 dark:border-sky-800/80 text-xs font-semibold text-sky-800 dark:text-sky-200">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Users className="w-3.5 h-3.5 text-sky-500" />
          <span>{totalVisitors} Pengunjung Total</span>
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
};
