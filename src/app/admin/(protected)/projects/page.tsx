import Link from "next/link";
import { Plus } from "lucide-react";
import { getProjects } from "@/lib/db";
import { ProjectTable } from "@/components/admin/ProjectTable";

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-sky-950 dark:text-white">Proyek</h1>
          <p className="mt-1 text-sm text-sky-800/70 dark:text-sky-100/60">
            Kelola daftar proyek yang tampil di halaman publik.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
        >
          <Plus size={16} /> Tambah Proyek
        </Link>
      </div>

      <ProjectTable projects={projects} />
    </div>
  );
}
