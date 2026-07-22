import React, { useState, useEffect } from 'react';
import { Image, Upload, Trash2, Copy, Check, FileText, HardDrive, Search, Filter, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Badge } from '../ui/Badge.js';
import { Media3DIcon } from './Media3DIcon.js';
import { MediaFile } from '../../types/portfolio.js';

interface MediaManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const MediaManager: React.FC<MediaManagerProps> = ({ onShowToast }) => {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadUrl, setUploadUrl] = useState('');
  const [uploadName, setUploadName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/media', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setFiles(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    onShowToast('URL media berhasil disalin ke clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName || !uploadUrl) {
      onShowToast('Nama dan URL file wajib diisi!', 'error');
      return;
    }

    setIsUploading(true);
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: uploadName,
          url: uploadUrl,
          type: uploadUrl.match(/\.(pdf|doc|docx)$/i) ? 'document' : 'image',
          sizeKb: Math.floor(Math.random() * 400) + 150,
        }),
      });

      if (res.ok) {
        onShowToast('File media berhasil ditambahkan!');
        setUploadName('');
        setUploadUrl('');
        fetchMedia();
      } else {
        onShowToast('Gagal menambahkan media.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan server.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus file "${name}" dari Media Manager?`)) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch(`/api/media/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        onShowToast('File media dihapus.');
        fetchMedia();
      }
    } catch (err) {
      onShowToast('Gagal menghapus file.', 'error');
    }
  };

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      {/* Black & Yellow Header Banner with 3D Animated Media Icon */}
      <div className="p-6 rounded-3xl bg-[#09090b] border border-yellow-500/30 shadow-[0_0_40px_rgba(250,204,21,0.12)] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-mono text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Black & Yellow Media Vault</span>
          </div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            Media Manager & Assets CDN
          </h2>
          <p className="text-xs text-yellow-200/70 max-w-xl">
            Kelola foto, screenshot proyek, dan dokumen CV dalam skema warna Black & Yellow eksklusif. Arahkan kursor pada ikon 3D di sebelah kanan untuk melihat animasi responsif React Three Fiber.
          </p>
        </div>

        {/* 3D Animated Media Icon Component */}
        <div className="shrink-0 z-10 flex flex-col items-center">
          <Media3DIcon size={120} label="Interactive 3D Media" />
        </div>
      </div>

      {/* Add / Upload Media Box */}
      <Card className="border border-yellow-500/30 bg-[#09090b]/90 text-white shadow-xl">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-yellow-400">
            <Upload className="w-4 h-4 text-yellow-400" />
            Tambah / Registrasi File Media Baru
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMedia} className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="Nama File (e.g. skyos-preview.png)"
              value={uploadName}
              onChange={(e) => setUploadName(e.target.value)}
              className="text-xs bg-[#18181b] border-yellow-500/30 text-yellow-100 placeholder:text-yellow-500/50 focus:border-yellow-400"
            />
            <Input
              placeholder="URL Gambar / CDN (https://images.unsplash.com/...)"
              value={uploadUrl}
              onChange={(e) => setUploadUrl(e.target.value)}
              className="text-xs bg-[#18181b] border-yellow-500/30 text-yellow-100 placeholder:text-yellow-500/50 focus:border-yellow-400"
            />
            <Button
              type="submit"
              disabled={isUploading}
              className="text-xs bg-yellow-400 text-black font-extrabold hover:bg-yellow-300 shadow-md shadow-yellow-500/20 border-none cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 mr-1" />
              {isUploading ? 'Menyimpan...' : 'Simpan Media'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Search & Media Grid Controls */}
      <div className="flex items-center justify-between gap-4 bg-[#09090b] p-3 rounded-2xl border border-yellow-500/30 shadow-lg">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-yellow-500" />
          <Input
            placeholder="Cari file media berdasarkan nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs bg-[#18181b] border-yellow-500/30 text-yellow-100 placeholder:text-yellow-500/50"
          />
        </div>
        <div className="text-xs text-yellow-300 font-mono font-bold">
          Total File Media: <span className="text-yellow-400 font-black">{filteredFiles.length}</span>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-yellow-400 font-mono text-xs">Memuat berkas media Black & Yellow...</div>
      ) : filteredFiles.length === 0 ? (
        <div className="text-center py-12 text-yellow-400/70 bg-[#09090b] rounded-2xl border border-dashed border-yellow-500/40 font-mono text-xs">
          Belum ada media terdaftar yang sesuai.
        </div>
      ) : (
        /* Black and Yellow Media Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredFiles.map((file) => (
            <Card
              key={file.id}
              className="group overflow-hidden border border-amber-500/30 bg-[#09090b] hover:border-yellow-400 hover:shadow-[0_0_25px_rgba(250,204,21,0.25)] transition-all duration-300"
            >
              <div className="relative aspect-video bg-[#18181b] overflow-hidden flex items-center justify-center border-b border-yellow-500/20">
                {file.type === 'image' ? (
                  <img
                    src={file.url}
                    alt={file.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-yellow-400">
                    <FileText className="w-10 h-10 text-yellow-400" />
                    <span className="text-[10px] font-bold text-yellow-200">Dokumen PDF/Word</span>
                  </div>
                )}
                <Badge
                  variant="amber"
                  className="absolute top-2 left-2 bg-black/90 text-yellow-400 border-yellow-500/40 text-[9px] backdrop-blur-md font-mono font-bold"
                >
                  {file.sizeKb} KB
                </Badge>
              </div>

              <div className="p-3 space-y-2">
                <p className="text-xs font-bold text-white truncate" title={file.name}>
                  {file.name}
                </p>

                <div className="flex items-center justify-between text-[10px] text-yellow-300/80 font-mono">
                  <span>{new Date(file.uploadedAt).toLocaleDateString('id-ID')}</span>
                  <span className="px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 uppercase text-[9px] font-bold">
                    {file.type}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 pt-2 border-t border-yellow-500/20">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-[10px] py-1 h-auto bg-[#18181b] text-yellow-300 border-yellow-500/30 hover:bg-yellow-400 hover:text-black font-bold cursor-pointer"
                    onClick={() => handleCopyUrl(file.id, file.url)}
                  >
                    {copiedId === file.id ? (
                      <>
                        <Check className="w-3 h-3 mr-1 text-emerald-400" /> Salin!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1 text-yellow-400" /> Copy URL
                      </>
                    )}
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    className="p-1.5 h-auto text-[10px] bg-red-950/80 text-red-300 border border-red-500/30 hover:bg-red-600 hover:text-white cursor-pointer"
                    onClick={() => handleDelete(file.id, file.name)}
                    title="Hapus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

