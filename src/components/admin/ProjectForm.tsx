"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";
import type { Project } from "@/types";

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isEdit = Boolean(project);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      title: String(form.get("title") ?? ""),
      description: String(form.get("description") ?? ""),
      imageUrl: String(form.get("imageUrl") ?? ""),
      tags: String(form.get("tags") ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      liveUrl: String(form.get("liveUrl") ?? ""),
      repoUrl: String(form.get("repoUrl") ?? ""),
      featured: form.get("featured") === "on",
    };

    try {
      const res = await fetch(
        isEdit ? `/api/projects/${project!.id}` : "/api/projects",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Gagal menyimpan proyek.");
      }

      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan proyek.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/50 bg-white/60 px-4 py-2.5 text-sm text-sky-950 outline-none backdrop-blur-md transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/50 dark:border-white/10 dark:bg-white/5 dark:text-white";
  const labelClass = "mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="title" className={labelClass}>Judul Proyek</label>
        <input id="title" name="title" required defaultValue={project?.title} className={inputClass} />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>Deskripsi</label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          defaultValue={project?.description}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="imageUrl" className={labelClass}>URL Gambar</label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          required
          defaultValue={project?.imageUrl}
          placeholder="https://..."
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="tags" className={labelClass}>Tags (pisahkan dengan koma)</label>
        <input
          id="tags"
          name="tags"
          defaultValue={project?.tags.join(", ")}
          placeholder="Next.js, TypeScript, Tailwind"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="liveUrl" className={labelClass}>Live URL (opsional)</label>
          <input id="liveUrl" name="liveUrl" type="url" defaultValue={project?.liveUrl} className={inputClass} />
        </div>
        <div>
          <label htmlFor="repoUrl" className={labelClass}>Repo URL (opsional)</label>
          <input id="repoUrl" name="repoUrl" type="url" defaultValue={project?.repoUrl} className={inputClass} />
        </div>
      </div>

      <label className="flex w-fit items-center gap-2 text-sm text-sky-900 dark:text-sky-100">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={project?.featured}
          className="h-4 w-4 rounded border-white/50 accent-sky-600"
        />
        Tandai sebagai proyek unggulan
      </label>

      {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
        {isEdit ? "Simpan Perubahan" : "Tambah Proyek"}
      </button>
    </form>
  );
}
