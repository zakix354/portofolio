import React, { useState, useEffect } from 'react';
import { Palette, Save, Sparkles, Layout, ToggleLeft, ToggleRight, Type, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { SiteAppearanceSettings } from '../../types/portfolio.js';

interface SiteAppearanceManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const SiteAppearanceManager: React.FC<SiteAppearanceManagerProps> = ({ onShowToast }) => {
  const [settings, setSettings] = useState<SiteAppearanceSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/site-appearance');
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/site-appearance', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        onShowToast('Tampilan website & tema berhasil diperbarui!');
      } else {
        onShowToast('Gagal menyimpan pengaturan tampilan.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="text-center py-12 text-slate-400">Memuat konfigurasi tampilan...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
            <Palette className="w-6 h-6 text-sky-500" />
            Tampilan Website & Tema 2026
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Kustomisasi teks Hero, pengumuman banner, tema warna aksen, font, dan efek kaca glassmorphism.
          </p>
        </div>

        <Button onClick={handleSave} disabled={saving} className="text-xs">
          <Save className="w-4 h-4 mr-1.5" />
          {saving ? 'Menyimpan...' : 'Simpan Tampilan'}
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Banner Announcement */}
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-500" /> Banner Pengumuman Atas (Announcement Bar)
              </CardTitle>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, bannerEnabled: !settings.bannerEnabled })}
                className="cursor-pointer text-sky-500 flex items-center gap-1.5 text-xs font-bold"
              >
                {settings.bannerEnabled ? (
                  <>
                    <ToggleRight className="w-7 h-7 text-sky-500" /> Banner Aktif
                  </>
                ) : (
                  <>
                    <ToggleLeft className="w-7 h-7 text-slate-400" /> Banner Sembunyi
                  </>
                )}
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <Input
              value={settings.bannerText}
              onChange={(e) => setSettings({ ...settings, bannerText: e.target.value })}
              placeholder="e.g. ⚡ Buka untuk Penawaran Proyek Konsultasi 2026"
              className="text-xs"
              disabled={!settings.bannerEnabled}
            />
          </CardContent>
        </Card>

        {/* Hero Section Copywriter */}
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Layout className="w-4 h-4 text-sky-500" /> Teks Hero Utama (Header Landing)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Judul Hero (Headline)</label>
              <Input
                value={settings.heroHeadline}
                onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
                className="mt-1 text-xs font-bold"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Subteks Deskripsi Hero</label>
              <textarea
                value={settings.heroSubtext}
                onChange={(e) => setSettings({ ...settings, heroSubtext: e.target.value })}
                rows={3}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">Teks Tombol CTA Utama</label>
                <Input
                  value={settings.ctaText}
                  onChange={(e) => setSettings({ ...settings, ctaText: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">URL Tujuan CTA</label>
                <Input
                  value={settings.ctaUrl}
                  onChange={(e) => setSettings({ ...settings, ctaUrl: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Theme & Glass Effects */}
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Palette className="w-4 h-4 text-purple-500" /> Warna Aksen & Efek Kaca
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Warna Aksen Utama</label>
              <select
                value={settings.themeAccent}
                onChange={(e) => setSettings({ ...settings, themeAccent: e.target.value as any })}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              >
                <option value="sky">Sky Blue 2026 (Default)</option>
                <option value="emerald">Emerald Cyber Green</option>
                <option value="violet">Violet Quantum</option>
                <option value="amber">Amber Gold</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Kekuatan Glassmorphism</label>
              <select
                value={settings.glassEffectStrength}
                onChange={(e) => setSettings({ ...settings, glassEffectStrength: e.target.value as any })}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              >
                <option value="subtle">Subtle Transparency</option>
                <option value="medium">Medium Blur</option>
                <option value="high">High Contrast Glass (2026)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-500">Gaya Tipografi Font</label>
              <select
                value={settings.fontStyle}
                onChange={(e) => setSettings({ ...settings, fontStyle: e.target.value as any })}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs text-slate-800 dark:text-sky-100"
              >
                <option value="sans">Plus Jakarta Sans / Inter</option>
                <option value="serif">Playfair / Display Serif</option>
                <option value="mono">Space Mono / Code</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* 3D WebGL Mode Settings CMS */}
        <Card className="border border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 to-blue-950/30">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center justify-between text-cyan-300">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> Konfigurasi 3D WebGL Interactive Core (CMS)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/30">
                Three.js 2026
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-300">
            <p className="text-slate-400 text-[11px]">
              Pengaturan 3D WebGL telah diaktifkan secara otomatis. Pengunjung website dapat memutar objek 3D Icosahedron, Quantum Cube, Torus Knot, dan 3D Skills Orbit Network secara interaktif di landing page.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>3D WebGL Engine: Active</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono font-bold">
                <span>WebGL 2.0 Hardware Accelerated</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
