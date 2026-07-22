import React, { useState, useEffect } from 'react';
import { GraduationCap, Plus, Trash2, Edit3, Calendar } from 'lucide-react';
import { Card, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Modal } from '../ui/Modal.js';
import { Education } from '../../types/portfolio.js';

interface EducationManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const EducationManager: React.FC<EducationManagerProps> = ({ onShowToast }) => {
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);

  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [period, setPeriod] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const res = await fetch('/api/education');
      if (res.ok) {
        const data = await res.json();
        setEducationList(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (edu?: Education) => {
    if (edu) {
      setEditingEdu(edu);
      setDegree(edu.degree);
      setInstitution(edu.institution);
      setPeriod(edu.period);
      setLocation(edu.location);
      setDescription(edu.description);
    } else {
      setEditingEdu(null);
      setDegree('Bachelor of Science in Computer Science');
      setInstitution('Institut Teknologi Bandung (ITB)');
      setPeriod('2016 - 2020');
      setLocation('Bandung, Indonesia');
      setDescription('');
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!degree || !institution) {
      onShowToast('Gelar dan Institusi wajib diisi!', 'error');
      return;
    }

    const payload = { degree, institution, period, location, description };

    try {
      const token = localStorage.getItem('sky_admin_token');
      const url = editingEdu ? `/api/education/${editingEdu.id}` : '/api/education';
      const method = editingEdu ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onShowToast(editingEdu ? 'Pendidikan diperbarui!' : 'Pendidikan baru ditambahkan!');
        setIsModalOpen(false);
        fetchEducation();
      } else {
        onShowToast('Gagal menyimpan data.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus riwayat pendidikan "${name}"?`)) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch(`/api/education/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        onShowToast('Data pendidikan dihapus.');
        fetchEducation();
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
            <GraduationCap className="w-6 h-6 text-sky-500" />
            Manajemen Riwayat Pendidikan
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Kelola gelar akademik, universitas, perguruan tinggi, dan pencapaian studi.
          </p>
        </div>

        <Button onClick={() => handleOpenModal()} className="text-xs">
          <Plus className="w-4 h-4 mr-1.5" />
          Tambah Pendidikan
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat riwayat pendidikan...</div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu) => (
            <Card
              key={edu.id}
              className="border border-sky-200/80 dark:border-sky-500/20 hover:border-sky-400 transition-all"
            >
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-sky-100 dark:border-sky-900/40">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-sky-100">{edu.degree}</h3>
                    <p className="text-xs font-bold text-sky-500">{edu.institution} ({edu.location})</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {edu.period}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => handleOpenModal(edu)}>
                      <Edit3 className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(edu.id, edu.degree)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <p className="pt-3 text-xs text-slate-600 dark:text-sky-200/80">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Education Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEdu ? 'Edit Riwayat Pendidikan' : 'Tambah Pendidikan'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Gelar / Degree</label>
            <Input value={degree} onChange={(e) => setDegree(e.target.value)} placeholder="Bachelor of Science in Computer Science" className="mt-1 text-xs" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Institusi / Universitas</label>
              <Input value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="Institut Teknologi Bandung" className="mt-1 text-xs" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Periode</label>
              <Input value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="2016 - 2020" className="mt-1 text-xs" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Lokasi</label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Bandung, Indonesia" className="mt-1 text-xs" />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Keterangan / IPK / Fokus Studi</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              placeholder="Fokus pada Distributed Systems, Lulus Cumlaude..."
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-sky-900">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Pendidikan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
