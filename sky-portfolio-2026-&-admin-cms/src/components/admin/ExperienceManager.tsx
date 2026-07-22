import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, Trash2, Edit3, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Modal } from '../ui/Modal.js';
import { Experience } from '../../types/portfolio.js';

interface ExperienceManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const ExperienceManager: React.FC<ExperienceManagerProps> = ({ onShowToast }) => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);

  // Form fields
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [period, setPeriod] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [achievementsText, setAchievementsText] = useState('');
  const [skillsText, setSkillsText] = useState('');

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await fetch('/api/experiences');
      if (res.ok) {
        const data = await res.json();
        setExperiences(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (exp?: Experience) => {
    if (exp) {
      setEditingExp(exp);
      setRole(exp.role);
      setCompany(exp.company);
      setPeriod(exp.period);
      setLocation(exp.location);
      setDescription(exp.description);
      setAchievementsText(exp.achievements.join('\n'));
      setSkillsText(exp.skills.join(', '));
    } else {
      setEditingExp(null);
      setRole('');
      setCompany('');
      setPeriod('2025 - Present');
      setLocation('Jakarta / Remote');
      setDescription('');
      setAchievementsText('');
      setSkillsText('React 19, TypeScript, Node.js');
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !company || !period) {
      onShowToast('Role, Perusahaan, dan Periode wajib diisi!', 'error');
      return;
    }

    const payload = {
      role,
      company,
      period,
      location,
      description,
      achievements: achievementsText.split('\n').filter((line) => line.trim().length > 0),
      skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
    };

    try {
      const token = localStorage.getItem('sky_admin_token');
      const url = editingExp ? `/api/experiences/${editingExp.id}` : '/api/experiences';
      const method = editingExp ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onShowToast(editingExp ? 'Pengalaman diperbarui!' : 'Pengalaman baru ditambahkan!');
        setIsModalOpen(false);
        fetchExperiences();
      } else {
        onShowToast('Gagal menyimpan data pengalaman.', 'error');
      }
    } catch (err) {
      onShowToast('Terjadi kesalahan jaringan.', 'error');
    }
  };

  const handleDelete = async (id: string, companyName: string) => {
    if (!confirm(`Hapus pengalaman kerja di "${companyName}"?`)) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch(`/api/experiences/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        onShowToast('Pengalaman kerja dihapus.');
        fetchExperiences();
      }
    } catch (err) {
      onShowToast('Gagal menghapus data.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-sky-500" />
            Manajemen Pengalaman Kerja & Timeline
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Kelola rekam jejak karir, pencapaian profesional, serta teknologi yang digunakan.
          </p>
        </div>

        <Button onClick={() => handleOpenModal()} className="text-xs">
          <Plus className="w-4 h-4 mr-1.5" />
          Tambah Pengalaman
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat riwayat kerja...</div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <Card
              key={exp.id}
              className="border border-sky-200/80 dark:border-sky-500/20 hover:border-sky-400 transition-all"
            >
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-sky-100 dark:border-sky-900/40">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-sky-100">{exp.role}</h3>
                    <p className="text-xs font-bold text-sky-500">{exp.company}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {exp.period}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => handleOpenModal(exp)}>
                      <Edit3 className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(exp.id, exp.company)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="pt-3 space-y-2">
                  <p className="text-xs text-slate-600 dark:text-sky-200/80">{exp.description}</p>

                  {exp.achievements.length > 0 && (
                    <div className="space-y-1 pt-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Pencapaian Utama:</p>
                      <ul className="space-y-1">
                        {exp.achievements.map((ach, i) => (
                          <li key={i} className="text-xs text-slate-700 dark:text-sky-200 flex items-start gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-sky-900/50 text-slate-700 dark:text-sky-300 border border-slate-200 dark:border-sky-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Experience Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingExp ? 'Edit Pengalaman Kerja' : 'Tambah Pengalaman Kerja'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Jabatan / Role</label>
              <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Lead Fullstack Architect" className="mt-1 text-xs" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Perusahaan</label>
              <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Skyline Tech" className="mt-1 text-xs" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Periode</label>
              <Input value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="2024 - Present" className="mt-1 text-xs" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Lokasi</label>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Jakarta / Remote" className="mt-1 text-xs" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Deskripsi Pekerjaan</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              placeholder="Gambaran umum tanggung jawab pekerjaan..."
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Pencapaian Utama (1 Per Baris)</label>
            <textarea
              value={achievementsText}
              onChange={(e) => setAchievementsText(e.target.value)}
              rows={3}
              className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              placeholder="Berhasil meningkatkan latency API sebesar 45%..."
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Teknologi Terkait (Pisahkan Koma)</label>
            <Input
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="React 19, Node.js, TypeScript, PostgreSQL"
              className="mt-1 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-sky-900">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Pengalaman</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
