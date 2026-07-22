import React, { useState, useEffect } from 'react';
import { Newspaper, Plus, Trash2, Edit3, Eye, FileText, Calendar, Tag } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Badge } from '../ui/Badge.js';
import { Modal } from '../ui/Modal.js';
import { BlogPost } from '../../types/portfolio.js';

interface BlogManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const BlogManager: React.FC<BlogManagerProps> = ({ onShowToast }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [status, setStatus] = useState<'Published' | 'Draft'>('Published');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/blog');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setTitle(post.title);
      setCategory(post.category);
      setExcerpt(post.excerpt);
      setContent(post.content);
      setCoverImage(post.coverImage);
      setTagsText(post.tags.join(', '));
      setStatus(post.status);
    } else {
      setEditingPost(null);
      setTitle('');
      setCategory('Web Development');
      setExcerpt('');
      setContent('');
      setCoverImage('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800');
      setTagsText('React 19, TypeScript');
      setStatus('Published');
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      onShowToast('Judul dan Konten Artikel wajib diisi!', 'error');
      return;
    }

    const payload = {
      title,
      category,
      excerpt,
      content,
      coverImage,
      tags: tagsText.split(',').map((t) => t.trim()).filter(Boolean),
      status,
    };

    try {
      const token = localStorage.getItem('sky_admin_token');
      const url = editingPost ? `/api/blog/${editingPost.id}` : '/api/blog';
      const method = editingPost ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onShowToast(editingPost ? 'Artikel berhasil diperbarui!' : 'Artikel baru berhasil diterbitkan!');
        setIsModalOpen(false);
        fetchPosts();
      } else {
        onShowToast('Gagal menyimpan artikel.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    }
  };

  const handleDelete = async (id: string, postTitle: string) => {
    if (!confirm(`Hapus artikel "${postTitle}"?`)) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch(`/api/blog/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        onShowToast('Artikel dihapus.');
        fetchPosts();
      }
    } catch (err) {
      onShowToast('Gagal menghapus.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-sky-500" />
            Manajemen Blog & Artikel Teknis
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Tulis dan publikasikan artikel teknologi, arsitektur software, serta tutorial pengembangan.
          </p>
        </div>

        <Button onClick={() => handleOpenModal()} className="text-xs">
          <Plus className="w-4 h-4 mr-1.5" />
          Tulis Artikel Baru
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat artikel...</div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 text-slate-400 bg-white/40 dark:bg-sky-950/20 rounded-2xl border border-dashed border-sky-200 dark:border-sky-900">
          Belum ada artikel terbit. Tulis artikel pertama Anda!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="border border-sky-200/80 dark:border-sky-500/20 hover:border-sky-400 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                  <Badge
                    variant={post.status === 'Published' ? 'emerald' : 'amber'}
                    className="absolute top-2 right-2"
                  >
                    {post.status}
                  </Badge>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-bold text-sky-500 uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-sky-100 line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-sky-300 line-clamp-2">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-semibold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-sky-950/40 border-t border-sky-100 dark:border-sky-900/40 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {new Date(post.createdAt).toLocaleDateString('id-ID')}
                </span>

                <div className="flex items-center gap-1.5">
                  <Button variant="outline" size="sm" onClick={() => handleOpenModal(post)}>
                    <Edit3 className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(post.id, post.title)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Blog Article Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPost ? 'Edit Artikel Blog' : 'Tulis Artikel Blog Baru'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Judul Artikel</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Arsitektur React 19 & Tailwind CSS v4" className="mt-1 text-xs" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Kategori</label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Web Development" className="mt-1 text-xs" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Status Publikasi</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              >
                <option value="Published">Published (Diterbitkan)</option>
                <option value="Draft">Draft (Konsep)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">URL Gambar Cover</label>
            <Input value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="https://images.unsplash.com/..." className="mt-1 text-xs" />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Ringkasan / Excerpt</label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              placeholder="Ringkasan singkat artikel..."
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Isi Konten Artikel</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100 font-mono"
              placeholder="Tulis artikel di sini..."
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Tag Artikel (Pisahkan Koma)</label>
            <Input value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="React 19, Tailwind CSS, TypeScript" className="mt-1 text-xs" />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-sky-900">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Artikel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
