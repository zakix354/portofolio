import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ExternalLink, Github, FolderGit2, Star, Eye } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Badge } from '../ui/Badge.js';
import { Button } from '../ui/Button.js';
import { ProjectModal } from './ProjectModal.js';
import { Project, ProjectCategory } from '../../types/portfolio.js';

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Fullstack', 'Cloud & DevOps', 'UI/UX', 'Backend', 'AI & ML'];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <Badge variant="sky" icon={<FolderGit2 className="w-3.5 h-3.5" />}>
            Karya & Portofolio
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-sky-50 tracking-tight">
            Proyek Pilihan 2026
          </h2>
          <p className="text-slate-600 dark:text-sky-200/70 text-sm sm:text-base">
            Kumpulan aplikasi cloud, web spatial OS, design system, dan sistem terdistribusi modern.
          </p>
        </div>

        {/* Filter Controls: Search Box & Category Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/60 dark:bg-[#131B2E]/60 backdrop-blur-md border border-sky-100 dark:border-sky-500/20 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-600 dark:text-sky-200 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari proyek atau teknologi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/60 dark:bg-[#131B2E]/60 backdrop-blur-md border border-sky-100 dark:border-sky-500/20 text-xs text-slate-900 dark:text-sky-100 placeholder-slate-400 dark:placeholder-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
            />
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full flex flex-col justify-between group">
                  <div>
                    {/* Thumbnail Banner */}
                    <div className="relative h-48 overflow-hidden rounded-t-2xl">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {project.featured && <Badge variant="amber">Featured</Badge>}
                        <Badge variant="sky">{project.category}</Badge>
                      </div>

                      {/* Stars count */}
                      {project.stars && project.stars > 0 && (
                        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md text-amber-400 text-[10px] font-bold flex items-center gap-1 border border-amber-500/30">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{project.stars}</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100 group-hover:text-sky-500 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-sky-200/70 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} variant="glass" size="sm">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 4 && (
                          <Badge variant="glass" size="sm">
                            +{project.tags.length - 4}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="p-6 pt-0 border-t border-sky-100/50 dark:border-sky-900/30 mt-4 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-300 hover:text-sky-700 dark:hover:text-sky-200 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Detail Proyek</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-sky-300 dark:hover:text-white hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
                        title="GitHub Code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-200 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-base font-semibold text-slate-500 dark:text-sky-300">
              Tidak ada proyek yang sesuai dengan kata kunci "{searchQuery}".
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
