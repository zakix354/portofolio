"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trash2, Star } from "lucide-react";
import type { Project } from "@/types";

export function ProjectTable({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Hapus proyek "${title}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus proyek.");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Gagal menghapus proyek.");
    } finally {
      setDeletingId(null);
    }
  }

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-white/50 p-8 text-center text-sm text-sky-800/60 dark:border-white/10 dark:text-sky-100/50">
        Belum ada proyek. Tambahkan proyek pertama Anda.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {projects.map((project) => (
        <div
          key={project.id}
          className="flex flex-col gap-3 rounded-xl border border-white/50 bg-white/40 p-4 backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-center"
        >
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
            <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 truncate font-semibold text-sky-950 dark:text-white">
              {project.title}
              {project.featured && <Star size={14} className="shrink-0 fill-sky-500 text-sky-500" />}
            </p>
            <p className="truncate text-xs text-sky-800/60 dark:text-sky-100/50">
              {project.tags.join(" · ")}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/admin/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-sky-800 hover:bg-white/70 dark:border-white/10 dark:bg-white/10 dark:text-sky-100"
            >
              <Pencil size={13} /> Edit
            </Link>
            <button
              type="button"
              onClick={() => handleDelete(project.id, project.title)}
              disabled={deletingId === project.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300/60 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100/70 disabled:opacity-50 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
            >
              <Trash2 size={13} /> Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
