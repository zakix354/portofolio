import React from 'react';
import { ExternalLink, Github, Star, Calendar, Tag, CheckCircle2 } from 'lucide-react';
import { Modal } from '../ui/Modal.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { Project } from '../../types/portfolio.js';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.category} • Status: ${project.status}`}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Project Image Banner */}
        <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden border border-sky-200/80 dark:border-sky-500/20 shadow-md">
          <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute top-3 right-3 flex items-center gap-2">
            {project.featured && <Badge variant="amber">Featured Project</Badge>}
            <Badge variant="sky">{project.category}</Badge>
          </div>
        </div>

        {/* Long Description */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-800 dark:text-sky-200 uppercase tracking-wider">
            Overview Arsitektur & Fitur
          </h4>
          <p className="text-sm text-slate-600 dark:text-sky-100/90 leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-800 dark:text-sky-200 uppercase tracking-wider flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-sky-500" />
            Teknologi & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="glass">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-sky-50/60 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-xs">
          <div>
            <span className="text-slate-500 dark:text-sky-400 block mb-0.5">Tanggal Dibuat:</span>
            <span className="font-semibold text-slate-800 dark:text-sky-200 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-sky-500" />
              {new Date(project.createdAt).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-sky-400 block mb-0.5">GitHub Stars:</span>
            <span className="font-semibold text-amber-500 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              {project.stars || 0} Stars
            </span>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-sky-100 dark:border-sky-900/40">
          <Button
            variant="outline"
            icon={<Github className="w-4 h-4" />}
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            GitHub Source Code
          </Button>

          <Button
            variant="primary"
            icon={<ExternalLink className="w-4 h-4" />}
            onClick={() => window.open(project.demoUrl, '_blank')}
          >
            Buka Live Demo
          </Button>
        </div>
      </div>
    </Modal>
  );
};
