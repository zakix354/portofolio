import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="max-w-xl">
      <h1 className="mb-6 font-display text-2xl font-bold text-sky-950 dark:text-white">
        Tambah Proyek
      </h1>
      <ProjectForm />
    </div>
  );
}
