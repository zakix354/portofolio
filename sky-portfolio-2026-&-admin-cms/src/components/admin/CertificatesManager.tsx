import React, { useState, useEffect } from 'react';
import { Award, Plus, Trash2, Edit3, ExternalLink, Calendar } from 'lucide-react';
import { Card, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Modal } from '../ui/Modal.js';
import { Certificate } from '../../types/portfolio.js';

interface CertificatesManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const CertificatesManager: React.FC<CertificatesManagerProps> = ({ onShowToast }) => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const res = await fetch('/api/certificates');
      if (res.ok) {
        const data = await res.json();
        setCertificates(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (cert?: Certificate) => {
    if (cert) {
      setEditingCert(cert);
      setTitle(cert.title);
      setIssuer(cert.issuer);
      setIssueDate(cert.issueDate);
      setCredentialUrl(cert.credentialUrl);
      setImageUrl(cert.imageUrl);
    } else {
      setEditingCert(null);
      setTitle('');
      setIssuer('Google Cloud');
      setIssueDate('2026-01-15');
      setCredentialUrl('#');
      setImageUrl('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400');
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !issuer) {
      onShowToast('Judul dan Penerbit Lisensi wajib diisi!', 'error');
      return;
    }

    const payload = { title, issuer, issueDate, credentialUrl, imageUrl };

    try {
      const token = localStorage.getItem('sky_admin_token');
      const url = editingCert ? `/api/certificates/${editingCert.id}` : '/api/certificates';
      const method = editingCert ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onShowToast(editingCert ? 'Sertifikat diperbarui!' : 'Sertifikat baru ditambahkan!');
        setIsModalOpen(false);
        fetchCertificates();
      } else {
        onShowToast('Gagal menyimpan sertifikat.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus sertifikat "${name}"?`)) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch(`/api/certificates/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        onShowToast('Sertifikat dihapus.');
        fetchCertificates();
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
            <Award className="w-6 h-6 text-sky-500" />
            Manajemen Sertifikat & Lisensi
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Kelola sertifikasi profesional, AWS/GCP badges, dan tautan verifikasi kredensial.
          </p>
        </div>

        <Button onClick={() => handleOpenModal()} className="text-xs">
          <Plus className="w-4 h-4 mr-1.5" />
          Tambah Sertifikat
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat sertifikat...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((cert) => (
            <Card
              key={cert.id}
              className="border border-sky-200/80 dark:border-sky-500/20 hover:border-sky-400 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="flex items-start gap-3 p-4">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-16 h-16 rounded-xl object-cover border border-sky-200 dark:border-sky-800 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-sky-100 line-clamp-2">{cert.title}</h3>
                  <p className="text-[11px] font-semibold text-sky-500">{cert.issuer}</p>
                  <p className="text-[10px] text-slate-500 dark:text-sky-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-sky-400" /> diterbitkan {cert.issueDate}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-sky-950/40 border-t border-sky-100 dark:border-sky-900/40 flex items-center justify-between">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-bold text-sky-500 hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" /> Verifikasi Kredensial
                </a>

                <div className="flex items-center gap-1.5">
                  <Button variant="outline" size="sm" onClick={() => handleOpenModal(cert)}>
                    <Edit3 className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(cert.id, cert.title)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Certificate Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCert ? 'Edit Sertifikat' : 'Tambah Sertifikat Baru'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">Judul Sertifikasi / Lisensi</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Google Cloud Certified Professional Architect" className="mt-1 text-xs" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Penerbit / Organisation</label>
              <Input value={issuer} onChange={(e) => setIssuer(e.target.value)} placeholder="Google Cloud / AWS" className="mt-1 text-xs" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Tanggal Terbit</label>
              <Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} className="mt-1 text-xs" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">URL Verifikasi Kredensial</label>
            <Input value={credentialUrl} onChange={(e) => setCredentialUrl(e.target.value)} placeholder="https://www.credly.com/..." className="mt-1 text-xs" />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-slate-500">URL Gambar / Badge Logo</label>
            <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://images.unsplash.com/..." className="mt-1 text-xs" />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-sky-900">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Sertifikat</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
