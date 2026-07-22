import { getProjects } from "@/lib/db";
import { ProjectCard } from "@/components/ui/ProjectCard";

export async function Projects() {
  const projects = await getProjects();

  return (
    <section id="projects" className="mx-auto mt-24 w-[92%] max-w-5xl scroll-mt-24">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-300">
          Portofolio
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-sky-950 dark:text-white sm:text-3xl">
          Proyek Terbaru
        </h2>
      </div>

      {projects.length === 0 ? (
        <p className="text-center text-sm text-sky-800/70 dark:text-sky-100/60">
          Belum ada proyek yang ditampilkan.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
