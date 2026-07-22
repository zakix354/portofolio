import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal.js';
import { Input, Textarea } from '../ui/Input.js';
import { Button } from '../ui/Button.js';
import { Project, ProjectCategory, ProjectStatus } from '../../types/portfolio.js';

interface ProjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (projectData: Partial<Project>) => Promise<void>;
  initialData?: Project | null;
  isLoading?: boolean;
}

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    category: 'Fullstack' as ProjectCategory,
    thumbnail: '',
    tagsStr: '',
    githubUrl: '',
    demoUrl: '',
    featured: false,
    status: 'Completed' as ProjectStatus,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        description: initialData.description || '',
        longDescription: initialData.longDescription || '',
        category: initialData.category || 'Fullstack',
        thumbnail: initialData.thumbnail || '',
        tagsStr: initialData.tags ? initialData.tags.join(', ') : '',
        githubUrl: initialData.githubUrl || '',
        demoUrl: initialData.demoUrl || '',
        featured: Boolean(initialData.featured),
        status: initialData.status || 'Completed',
      });
    } else {
      setForm({
        title: '',
        description: '',
        longDescription: '',
        category: 'Fullstack',
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
        tagsStr: 'React 19, TypeScript, Tailwind CSS v4',
        githubUrl: 'https://github.com/adrian-skydev/my-project',
        demoUrl: 'https://my-demo-app.dev',
        featured: false,
        status: 'Completed',
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tags = form.tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    await onSubmit({
      title: form.title,
      description: form.description,
      longDescription: form.longDescription || form.description,
      category: form.category,
      thumbnail: form.thumbnail,
      tags,
      githubUrl: form.githubUrl,
      demoUrl: form.demoUrl,
      featured: form.featured,
      status: form.status,
    });
  };

  const categories: ProjectCategory[] = [
    'Fullstack',
    'Backend',
    'Frontend',
    'Cloud & DevOps',
    'AI & ML',
    'UI/UX',
  ];

  const statuses: ProjectStatus[] = ['Completed', 'In Progress', 'Featured', 'Archived'];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Proyek Portofolio' : 'Tambah Proyek Baru'}
      subtitle="Isi detail proyek untuk dipublikasikan di halaman utama."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Judul Proyek *"
          placeholder="Contoh: SkyOS Spatial Cloud Workspace"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-sky-200 mb-1.5">
              Kategori *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ProjectCategory })}
              className="w-full rounded-xl bg-white/60 dark:bg-slate-900/60 border border-sky-200/80 dark:border-sky-500/20 px-3.5 py-2.5 text-sm text-slate-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-white">
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-sky-200 mb-1.5">
              Status *
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })}
              className="w-full rounded-xl bg-white/60 dark:bg-slate-900/60 border border-sky-200/80 dark:border-sky-500/20 px-3.5 py-2.5 text-sm text-slate-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {statuses.map((s) => (
                <option key={s} value={s} className="bg-slate-900 text-white">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Textarea
          label="Deskripsi Singkat *"
          placeholder="Penjelasan singkat 1-2 kalimat untuk kartu proyek..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={2}
          required
        />

        <Textarea
          label="Deskripsi Lengkap / Arsitektur"
          placeholder="Penjelasan arsitektur teknis mendalam untuk modal detail..."
          value={form.longDescription}
          onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
          rows={3}
        />

        <Input
          label="URL Thumbnail / Gambar Header *"
          placeholder="https://images.unsplash.com/photo-..."
          value={form.thumbnail}
          onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
          required
        />

        <Input
          label="Tags Teknologi (Pisahkan dengan koma) *"
          placeholder="React 19, TypeScript, PostgreSQL, Docker"
          value={form.tagsStr}
          onChange={(e) => setForm({ ...form, tagsStr: e.target.value })}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="GitHub Repository Link"
            placeholder="https://github.com/username/repo"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
          />

          <Input
            label="Live Demo URL"
            placeholder="https://my-app.dev"
            value={form.demoUrl}
            onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="featuredToggle"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            className="w-4 h-4 rounded text-sky-500 focus:ring-sky-400 cursor-pointer"
          />
          <label htmlFor="featuredToggle" className="text-xs font-semibold text-slate-800 dark:text-sky-200 cursor-pointer">
            Tampilkan sebagai <span className="text-amber-500">Featured Project</span> di halaman utama
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-sky-100 dark:border-sky-900/40">
          <Button type="button" variant="ghost" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {initialData ? 'Simpan Perubahan' : 'Tambah Proyek'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
