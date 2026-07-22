import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/db";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);
  if (!project) notFound();

  return (
    <div className="max-w-xl">
      <h1 className="mb-6 font-display text-2xl font-bold text-sky-950 dark:text-white">
        Edit Proyek
      </h1>
      <ProjectForm project={project} />
    </div>
  );
}
