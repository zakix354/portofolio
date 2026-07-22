import React from 'react';
import { Cloud, ArrowUp, Github, Linkedin, Twitter, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-sky-200/60 dark:border-sky-900/40 bg-white/40 dark:bg-[#0A1120]/60 backdrop-blur-md pt-16 pb-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-sky-100 dark:border-sky-900/40">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/30">
                <Cloud className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-sky-50 tracking-tight">
                Sky<span className="text-sky-500">Dev</span> 2026
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-sky-200/70 max-w-sm leading-relaxed">
              Website portofolio developer modern 2026 dengan Sky Theme, Glassmorphism UI, arsitektur cloud fullstack, dan Admin CMS terintegrasi.
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-sky-100 uppercase tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-sky-300">
              <li><a href="#home" className="hover:text-sky-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-sky-500 transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-sky-500 transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-sky-500 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-sky-500 transition-colors">Contact</a></li>
              <li>
                <button onClick={onNavigateAdmin} className="text-sky-600 dark:text-sky-400 font-bold hover:underline cursor-pointer flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin CMS
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 space-y-4 flex flex-col items-start md:items-end justify-between">
            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 text-slate-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200/60 dark:border-sky-500/20 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 text-slate-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200/60 dark:border-sky-500/20 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 text-slate-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200/60 dark:border-sky-500/20 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-bold hover:bg-sky-200 dark:hover:bg-sky-900 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Kembali Ke Atas</span>
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-sky-400">
          <p>© 2026 Adrian Pratama. Hak Cipta Dilindungi.</p>
          <p>Dirancang dengan Sky Theme 2026 • React 19 • Express • Tailwind CSS v4</p>
        </div>
      </div>
    </footer>
  );
};
