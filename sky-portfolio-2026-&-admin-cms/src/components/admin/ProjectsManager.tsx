import React, { useState } from 'react';
import { Plus, Search, Edit3, Trash2, ExternalLink, Github, Star, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { Modal } from '../ui/Modal.js';
import { useToast } from '../ui/Toast.js';
import { ProjectFormModal } from './ProjectFormModal.js';
import { Project } from '../../types/portfolio.js';

interface ProjectsManagerProps {
  projects: Project[];
  onRefresh: () => void;
  token: string | null;
}

export const ProjectsManager: React.FC<ProjectsManagerProps> = ({
  projects,
  onRefresh,
  token,
}) => {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Fullstack', 'Cloud & DevOps', 'UI/UX', 'Backend', 'AI & ML'];

  const filteredProjects = projects.filter((p) => {
    const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleCreateOrUpdate = async (projectData: Partial<Project>) => {
    setLoading(true);
    try {
      const url = editingProject ? `/api/projects/${editingProject.id}` : '/api/projects';
      const method = editingProject ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(projectData),
      });

      if (res.ok) {
        showToast(
          editingProject ? 'Proyek berhasil diperbarui!' : 'Proyek baru berhasil ditambahkan!',
          'success'
        );
        setIsAddModalOpen(false);
        setEditingProject(null);
        onRefresh();
      } else {
        const errData = await res.json();
        showToast(errData.error || 'Gagal menyimpan proyek.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingProject) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${deletingProject.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        showToast('Proyek berhasil dihapus.', 'success');
        setDeletingProject(null);
        onRefresh();
      } else {
        showToast('Gagal menghapus proyek.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-sky-50">
            Kelola Portofolio Proyek (CRUD)
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-400">
            Total {projects.length} proyek tersimpan di database.
          </p>
        </div>

        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setEditingProject(null);
            setIsAddModalOpen(true);
          }}
        >
          Tambah Proyek Baru
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Cari judul proyek..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-sky-200/80 dark:border-sky-500/20 text-xs text-slate-900 dark:text-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-sky-500 text-white'
                  : 'bg-sky-100/50 dark:bg-sky-950/50 text-slate-600 dark:text-sky-300 hover:bg-sky-200/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {/* Projects Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sky-50/80 dark:bg-sky-950/50 border-b border-sky-100 dark:border-sky-900/40 text-[11px] font-bold text-slate-500 dark:text-sky-400 uppercase">
                <th className="py-3.5 px-4">Proyek</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Teknologi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-100/60 dark:divide-sky-900/30 text-xs">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-sky-50/40 dark:hover:bg-sky-900/20 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.thumbnail}
                        alt={p.title}
                        className="w-12 h-10 rounded-lg object-cover border border-sky-200 dark:border-sky-800 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-sky-100 flex items-center gap-1.5">
                          {p.title}
                          {p.featured && <Badge variant="amber" size="sm">Featured</Badge>}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-sky-400 line-clamp-1 max-w-xs">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant="sky" size="sm">{p.category}</Badge>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="px-1.5 py-0.5 rounded bg-sky-100/60 dark:bg-sky-900/60 text-[10px] text-sky-700 dark:text-sky-300 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={p.status === 'Completed' ? 'emerald' : 'amber'} size="sm">
                      {p.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setEditingProject(p);
                          setIsAddModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors cursor-pointer"
                        title="Edit Proyek"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setDeletingProject(p)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100/50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                        title="Hapus Proyek"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add / Edit Form Modal */}
      <ProjectFormModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingProject(null);
        }}
        onSubmit={handleCreateOrUpdate}
        initialData={editingProject}
        isLoading={loading}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingProject}
        onClose={() => setDeletingProject(null)}
        title="Konfirmasi Hapus Proyek"
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p>
              Apakah Anda yakin ingin menghapus proyek <span className="font-bold">{deletingProject?.title}</span>? Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setDeletingProject(null)}>
              Batal
            </Button>
            <Button variant="danger" isLoading={loading} onClick={handleDelete}>
              Hapus Permanen
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
