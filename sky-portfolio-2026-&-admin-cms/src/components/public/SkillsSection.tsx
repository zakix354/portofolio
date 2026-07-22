import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Layout, Database, Server, Palette, Layers, CheckCircle2, Globe2, ListFilter } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Badge } from '../ui/Badge.js';
import { ThreeDSkillsGlobe } from './ThreeDSkillsGlobe.js';
import { SkillCategory } from '../../types/portfolio.js';
import { playUiSound } from '../../utils/audio.js';

interface SkillsSectionProps {
  skills: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [view3DGlobe, setView3DGlobe] = useState<boolean>(false);

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'UI/UX'];

  const categoryIcons: Record<string, React.ReactNode> = {
    Frontend: <Layout className="w-4 h-4 text-sky-500" />,
    Backend: <Server className="w-4 h-4 text-blue-500" />,
    Database: <Database className="w-4 h-4 text-cyan-500" />,
    DevOps: <Cpu className="w-4 h-4 text-indigo-500" />,
    'UI/UX': <Palette className="w-4 h-4 text-emerald-500" />,
  };

  const filteredCategories =
    selectedCategory === 'All'
      ? skills
      : skills.filter((cat) => cat.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <Badge variant="sky" icon={<Layers className="w-3.5 h-3.5" />}>
            Tech Stack & 3D Interactive
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-sky-50 tracking-tight">
            Keahlian & Spesialisasi Teknis
          </h2>
          <p className="text-slate-600 dark:text-sky-200/70 text-sm sm:text-base">
            Grup keahlian teknikal berbasis Glassmorphism Badge dan visualisasi 3D WebGL Matrix.
          </p>
        </div>

        {/* View Mode & Category Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playUiSound('click');
                  setSelectedCategory(cat);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
                    : 'bg-white/60 dark:bg-[#070d19]/80 backdrop-blur-md text-slate-600 dark:text-sky-200 hover:bg-white dark:hover:bg-slate-800 border border-sky-100 dark:border-cyan-500/20'
                }`}
              >
                {categoryIcons[cat]}
                <span>{cat}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              setView3DGlobe(!view3DGlobe);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border transition-all cursor-pointer ${
              view3DGlobe
                ? 'bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/30'
                : 'bg-[#030712]/90 text-cyan-400 border-cyan-500/30 hover:border-cyan-400'
            }`}
          >
            {view3DGlobe ? <ListFilter className="w-4 h-4" /> : <Globe2 className="w-4 h-4 text-cyan-400" />}
            <span>{view3DGlobe ? 'Tampilan Grid Standard' : 'Mode 3D Orbit Globe'}</span>
          </button>
        </div>

        {view3DGlobe ? (
          <div className="max-w-md mx-auto">
            <ThreeDSkillsGlobe />
          </div>
        ) : (
          /* Skills Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((group, groupIdx) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: groupIdx * 0.1 }}
              >
                <Card className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-sky-100 dark:border-cyan-500/20">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                        {categoryIcons[group.category] || <Cpu className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100">{group.name}</h3>
                        <p className="text-xs font-medium text-slate-500 dark:text-cyan-400">
                          {group.skills.length} spesialisasi aktif
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {group.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-800 dark:text-sky-100 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                              {skill.name}
                            </span>
                            <span className="text-cyan-400 font-mono font-bold">{skill.level}%</span>
                          </div>

                          {/* Progress Meter */}
                          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#030712] overflow-hidden border border-cyan-500/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-600 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                            />
                          </div>

                          {skill.description && (
                            <p className="text-[11px] text-slate-500 dark:text-sky-300/70">{skill.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

