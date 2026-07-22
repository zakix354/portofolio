import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, ArrowRight, Github, Linkedin, Twitter, Sparkles, Code2, CheckCircle2, Terminal, Box, User } from 'lucide-react';
import { Button } from '../ui/Button.js';
import { ThreeDCloudBackground } from './ThreeDCloudBackground.js';
import { ThreeDTechCore } from './ThreeDTechCore.js';
import { ProfileInfo } from '../../types/portfolio.js';
import { playUiSound } from '../../utils/audio.js';

interface HeroSectionProps {
  profile: ProfileInfo;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  const [show3DMode, setShow3DMode] = useState(false);

  const handleScrollTo = (id: string) => {
    playUiSound('click');
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      <ThreeDCloudBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-md text-cyan-400 text-xs font-mono font-bold shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span>{profile.availability}</span>
              <span className="text-cyan-500">•</span>
              <span className="text-slate-600 dark:text-sky-300">Sky Black & Light Blue 2026</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-sky-50 tracking-tight leading-[1.1]">
              Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">High-Performance</span> Cloud & AI Systems.
            </h1>

            {/* Profile Title & Bio */}
            <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-sky-100 max-w-2xl leading-relaxed">
              Halo! Saya <span className="text-cyan-400">{profile.name}</span>, seorang {profile.title}.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-sky-200/80 max-w-xl leading-relaxed">
              {profile.bio}
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => handleScrollTo('#projects')}
                className="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-cyan-400 font-bold border-none text-white shadow-lg shadow-cyan-500/25"
              >
                Lihat Portofolio Proyek
              </Button>

              <Button
                variant="glass"
                size="lg"
                icon={<Download className="w-5 h-5 text-cyan-400" />}
                onClick={() => {
                  playUiSound('click');
                  window.open(profile.cvUrl, '_blank');
                }}
                className="dark:bg-[#070d19]/80 dark:border-cyan-500/30 text-cyan-300 font-bold hover:border-cyan-400"
              >
                Download CV (PDF)
              </Button>
            </div>

            {/* Social Links & Quick Badge Stats */}
            <div className="pt-6 border-t border-sky-200/60 dark:border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 dark:text-cyan-400/80 uppercase tracking-wider font-mono">
                  Connect:
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playUiSound('click')}
                  className="p-2.5 rounded-xl bg-white/60 dark:bg-[#030712] hover:bg-cyan-500/20 text-slate-700 dark:text-sky-200 border border-sky-200 dark:border-cyan-500/30 transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playUiSound('click')}
                  className="p-2.5 rounded-xl bg-white/60 dark:bg-[#030712] hover:bg-cyan-500/20 text-slate-700 dark:text-sky-200 border border-sky-200 dark:border-cyan-500/30 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                </a>
                <a
                  href={profile.twitter}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playUiSound('click')}
                  className="p-2.5 rounded-xl bg-white/60 dark:bg-[#030712] hover:bg-cyan-500/20 text-slate-700 dark:text-sky-200 border border-sky-200 dark:border-cyan-500/30 transition-all"
                  aria-label="Twitter/X"
                >
                  <Twitter className="w-4 h-4 text-cyan-400" />
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs font-bold font-mono text-slate-600 dark:text-sky-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>6+ Years Exp</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>45+ Deployments</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Floating Cards / 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* View Mode Switcher Pills */}
            <div className="flex items-center justify-center gap-2 mb-4 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  setShow3DMode(false);
                }}
                className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-bold ${
                  !show3DMode
                    ? 'bg-cyan-500 text-black border-cyan-400 shadow-md shadow-cyan-500/25'
                    : 'bg-black/60 text-sky-200 border-cyan-500/20 hover:text-cyan-300'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>2D Avatar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playUiSound('click');
                  setShow3DMode(true);
                }}
                className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-bold ${
                  show3DMode
                    ? 'bg-cyan-500 text-black border-cyan-400 shadow-md shadow-cyan-500/25'
                    : 'bg-black/60 text-sky-200 border-cyan-500/20 hover:text-cyan-300'
                }`}
              >
                <Box className="w-3.5 h-3.5 text-cyan-900" />
                <span>3D WebGL Core</span>
                <span className="px-1.5 py-0.5 text-[9px] rounded bg-cyan-900 text-cyan-200 font-extrabold animate-pulse">
                  NEW
                </span>
              </button>
            </div>

            {show3DMode ? (
              <ThreeDTechCore />
            ) : (
              /* Main Avatar / Glass Frame */
              <div className="relative mx-auto max-w-md">
                {/* Aurora Glow Ring */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-600 opacity-30 blur-xl animate-pulse" />

                <div className="relative overflow-hidden rounded-3xl bg-white/80 dark:bg-[#070d19]/90 backdrop-blur-2xl border border-sky-200 dark:border-cyan-500/40 p-4 shadow-2xl shadow-cyan-500/10">
                  <div className="relative h-96 rounded-2xl overflow-hidden bg-[#030712]">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />

                    {/* Floating Code Snippet Card */}
                    <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#030712]/95 backdrop-blur-md border border-cyan-500/40 text-white font-mono text-xs shadow-xl">
                      <div className="flex items-center justify-between pb-1.5 border-b border-cyan-500/20 text-[10px] text-cyan-400">
                        <div className="flex items-center gap-1.5 font-bold">
                          <Terminal className="w-3.5 h-3.5" />
                          <span>sky-architect.ts</span>
                        </div>
                        <span className="text-emerald-400 font-bold">● Active 2026</span>
                      </div>
                      <p className="mt-2 text-sky-200">
                        <span className="text-purple-400">const</span> dev = <span className="text-yellow-300">new</span> SkyArchitect({`{`}
                      </p>
                      <p className="pl-4 text-sky-300">stack: [<span className="text-cyan-300">'React 19'</span>, <span className="text-cyan-300">'Go'</span>, <span className="text-cyan-300">'Gemini AI'</span>],</p>
                      <p className="pl-4 text-sky-300">performance: <span className="text-emerald-400">'100% Lighthouse'</span></p>
                      <p className="text-sky-200">{`}`});</p>
                    </div>
                  </div>
                </div>

                {/* Top Floating Glass Badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -right-6 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#070d19]/95 backdrop-blur-xl border border-sky-300 dark:border-cyan-500/40 shadow-xl flex items-center gap-3 z-20"
                >
                  <div className="p-2 rounded-xl bg-cyan-500 text-black shadow-md shadow-cyan-500/30">
                    <Code2 className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-sky-300">Architecture</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Cloud First</p>
                  </div>
                </motion.div>

                {/* Bottom Floating Glass Badge */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-6 -left-6 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#070d19]/95 backdrop-blur-xl border border-sky-300 dark:border-cyan-500/40 shadow-xl flex items-center gap-3 z-20"
                >
                  <div className="p-2 rounded-xl bg-sky-500 text-white shadow-md shadow-sky-500/30">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-sky-300">GenAI Agent</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Gemini 2.5 RAG</p>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
