import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlassCard className="group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute top-3 left-3 rounded-full bg-sky-500/90 text-white text-xs px-3 py-1 shadow">
            Unggulan
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-semibold text-sky-900 dark:text-sky-50">
          {project.title}
        </h3>
        <p className="text-sm text-sky-800/80 dark:text-sky-100/70 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {project.tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-100"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-100"
            >
              <Github size={16} /> Kode
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
