import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Menu, X, ShieldCheck, Calculator, Volume2, VolumeX, Terminal, Newspaper, Award } from 'lucide-react';
import { ThemeToggle } from '../layout/ThemeToggle.js';
import { useAuth } from '../../context/AuthContext.js';
import { ProjectEstimatorModal } from './ProjectEstimatorModal.js';
import { playUiSound, toggleAudioMute, isAudioMuted } from '../../utils/audio.js';

interface NavbarProps {
  activeSection?: string;
  onNavigateAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = 'home', onNavigateAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Blog', href: '#blog', id: 'blog' },
    { name: 'Sertifikasi', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playUiSound('click');
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleMute = () => {
    const newMute = toggleAudioMute();
    setMuted(newMute);
    playUiSound('click');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-8 pt-3 pb-2 transition-all duration-300 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto gap-2">
          {/* Brand Capsule */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-[#030712]/90 backdrop-blur-xl border border-sky-200 dark:border-cyan-500/30 shadow-lg shadow-sky-500/5 dark:shadow-[0_0_20px_rgba(6,182,212,0.15)] group transition-all shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-400 via-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/30 group-hover:scale-105 transition-transform">
              <Cloud className="w-4 h-4 fill-white/20 text-white" />
            </div>
            <div>
              <span className="text-sm sm:text-base font-black text-slate-900 dark:text-sky-50 tracking-tight">
                Sky<span className="text-cyan-400">Dev</span>
              </span>
              <span className="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-cyan-500/10 dark:bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">
                2026
              </span>
            </div>
          </a>

          {/* Desktop Nav Capsule */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-2xl bg-white/80 dark:bg-[#030712]/90 backdrop-blur-xl border border-sky-200 dark:border-cyan-500/30 shadow-lg shadow-sky-500/5 dark:shadow-[0_0_20px_rgba(6,182,212,0.12)]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-500/15 border border-cyan-400/40 shadow-sm'
                      : 'text-slate-600 dark:text-sky-200/80 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-cyan-500/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Actions & Buttons */}
          <div className="flex items-center gap-1.5">
            {/* Audio Toggle */}
            <button
              onClick={handleToggleMute}
              className="p-2 rounded-xl bg-white/80 dark:bg-[#030712]/90 border border-sky-200 dark:border-cyan-500/30 text-cyan-400 hover:scale-105 transition-transform cursor-pointer"
              title={muted ? 'Buka Suara' : 'Mute Suara'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* Cost Estimator Button */}
            <button
              onClick={() => {
                playUiSound('click');
                setIsEstimatorOpen(true);
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-400 hover:bg-cyan-500/25 text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.1)]"
            >
              <Calculator className="w-3.5 h-3.5 text-cyan-400" />
              <span>Estimasi Proyek</span>
            </button>

            <ThemeToggle />

            {/* Admin Login Button */}
            <button
              onClick={onNavigateAdmin}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-cyan-400 text-white text-xs font-bold shadow-md shadow-cyan-500/25 active:scale-95 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">{isAuthenticated ? 'Admin Panel' : 'Admin'}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                playUiSound('click');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-xl bg-white/80 dark:bg-[#030712]/90 border border-sky-200 dark:border-cyan-500/30 text-slate-700 dark:text-sky-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5 text-cyan-400" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="lg:hidden pointer-events-auto mt-2 max-w-7xl mx-auto rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-2xl border border-sky-200 dark:border-cyan-500/30 shadow-2xl p-4 flex flex-col gap-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-sky-100 rounded-xl hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <button
                onClick={() => {
                  playUiSound('click');
                  setMobileMenuOpen(false);
                  setIsEstimatorOpen(true);
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-400 font-bold text-xs"
              >
                <Calculator className="w-4 h-4" /> Hitung Estimasi Anggaran Proyek
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Estimator Modal */}
      <ProjectEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
      />
    </>
  );
};
