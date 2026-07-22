import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award, MapPin, Calendar, CheckCircle2, ChevronRight, UserCheck } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Badge } from '../ui/Badge.js';
import { ProfileInfo, Experience, Education } from '../../types/portfolio.js';

interface AboutSectionProps {
  profile: ProfileInfo;
  experiences: Experience[];
  education: Education[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, experiences, education }) => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <Badge variant="sky" icon={<UserCheck className="w-3.5 h-3.5" />}>
            Tentang Saya
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-sky-50 tracking-tight">
            Pengalaman & Background Teknikal
          </h2>
          <p className="text-slate-600 dark:text-sky-200/70 text-sm sm:text-base">
            Perjalanan karir fullstack engineering, pengembangan sistem cloud, dan komitmen terhadap kualitas kode.
          </p>
        </div>

        {/* Profile Card & Bio Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          <div className="lg:col-span-5">
            <Card className="p-8 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-sky-400/50 shadow-md">
                    <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-sky-100">{profile.name}</h3>
                    <p className="text-xs font-semibold text-sky-600 dark:text-sky-300">{profile.title}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 dark:text-sky-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{profile.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-sky-200/80 leading-relaxed">
                  {profile.shortBio}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-sky-100 dark:border-sky-900/40 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-sky-400">Email Utama:</span>
                    <span className="font-semibold text-slate-800 dark:text-sky-200">{profile.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-sky-400">Status Pekerjaan:</span>
                    <Badge variant="emerald">{profile.availability}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-sky-400">Fokus Arsitektur:</span>
                    <span className="font-semibold text-sky-600 dark:text-sky-300">Fullstack & Cloud Native</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-sky-100 dark:border-sky-900/40 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/40">
                  <p className="text-xl font-extrabold text-sky-600 dark:text-sky-300">5+</p>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-sky-400">Tahun Karir</p>
                </div>
                <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/40">
                  <p className="text-xl font-extrabold text-sky-600 dark:text-sky-300">25+</p>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-sky-400">Proyek Rilis</p>
                </div>
                <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/40">
                  <p className="text-xl font-extrabold text-sky-600 dark:text-sky-300">99.9%</p>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-sky-400">Uptime Rate</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Experience & Education Tabs */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 h-full">
              {/* Tab Selector */}
              <div className="flex items-center gap-2 mb-8 p-1 rounded-xl bg-sky-100/60 dark:bg-sky-950/60 border border-sky-200/60 dark:border-sky-800/60 w-fit">
                <button
                  onClick={() => setActiveTab('experience')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'experience'
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                      : 'text-slate-600 dark:text-sky-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Pengalaman Kerja</span>
                </button>
                <button
                  onClick={() => setActiveTab('education')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'education'
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                      : 'text-slate-600 dark:text-sky-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Pendidikan</span>
                </button>
              </div>

              {/* Tab Content: Experience Timeline */}
              {activeTab === 'experience' && (
                <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-sky-200 dark:before:bg-sky-800">
                  {experiences.map((exp, idx) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative pl-9 group"
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full border-2 border-sky-500 bg-white dark:bg-slate-900 group-hover:scale-125 transition-transform" />

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-base font-bold text-slate-900 dark:text-sky-100">{exp.role}</h4>
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                          {exp.company} • {exp.location}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-sky-200/80 leading-relaxed">
                          {exp.description}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {exp.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-sky-200/70">
                              <ChevronRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.skills.map((skill) => (
                            <Badge key={skill} variant="glass" size="sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Tab Content: Education */}
              {activeTab === 'education' && (
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-4 rounded-xl bg-sky-50/50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/50 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-slate-900 dark:text-sky-100">{edu.degree}</h4>
                        <span className="text-xs font-semibold text-sky-600 dark:text-sky-300">{edu.period}</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-sky-200">
                        {edu.institution} • {edu.location}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-sky-200/70 leading-relaxed">{edu.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
