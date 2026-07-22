import React, { useState, useEffect } from 'react';
import { Share2, Save, ExternalLink, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { SocialLink } from '../../types/portfolio.js';

interface SocialsManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const SocialsManager: React.FC<SocialsManagerProps> = ({ onShowToast }) => {
  const [socials, setSocials] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSocials();
  }, []);

  const fetchSocials = async () => {
    try {
      const res = await fetch('/api/socials');
      if (res.ok) {
        const data = await res.json();
        setSocials(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUrlChange = (id: string, newUrl: string) => {
    setSocials((prev) =>
      prev.map((s) => (s.id === id ? { ...s, url: newUrl } : s))
    );
  };

  const handleToggle = (id: string) => {
    setSocials((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/socials', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(socials),
      });

      if (res.ok) {
        onShowToast('Tautan media sosial berhasil diperbarui!');
      } else {
        onShowToast('Gagal menyimpan media sosial.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
            <Share2 className="w-6 h-6 text-sky-500" />
            Manajemen Tautan Media Sosial
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Atur link profil sosial media yang ditampilkan di header, hero, dan footer website.
          </p>
        </div>

        <Button onClick={handleSave} disabled={saving} className="text-xs">
          <Save className="w-4 h-4 mr-1.5" />
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat media sosial...</div>
      ) : (
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardContent className="p-4 space-y-4">
            {socials.map((soc) => (
              <div
                key={soc.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/80 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40"
              >
                <div className="flex items-center gap-3 w-full sm:w-48 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggle(soc.id)}
                    className="cursor-pointer text-sky-500 hover:scale-110 transition-transform"
                    title={soc.enabled ? 'Aktif' : 'Nonaktif'}
                  >
                    {soc.enabled ? (
                      <ToggleRight className="w-7 h-7 text-sky-500" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-400" />
                    )}
                  </button>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-sky-100 block">{soc.platform}</span>
                    <span
                      className={`text-[9px] font-bold ${
                        soc.enabled ? 'text-emerald-500' : 'text-slate-400'
                      }`}
                    >
                      {soc.enabled ? 'Tampil di Website' : 'Disembunyikan'}
                    </span>
                  </div>
                </div>

                <div className="flex-1 w-full flex items-center gap-2">
                  <Input
                    value={soc.url}
                    onChange={(e) => handleUrlChange(soc.id, e.target.value)}
                    placeholder={`https://${soc.platform.toLowerCase()}.com/...`}
                    className="text-xs"
                  />
                  {soc.url && soc.url !== '#' && (
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300 hover:scale-105 transition-transform"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
