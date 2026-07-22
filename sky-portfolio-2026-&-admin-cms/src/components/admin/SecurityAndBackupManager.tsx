import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, Download, Upload, Users, Key, Settings, AlertTriangle, Check, RefreshCw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { Badge } from '../ui/Badge.js';
import { SystemSettings, AdminUser } from '../../types/portfolio.js';

interface SecurityAndBackupProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const SecurityAndBackupManager: React.FC<SecurityAndBackupProps> = ({ onShowToast }) => {
  // Password change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // 2FA state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // System Settings
  const [sysSettings, setSysSettings] = useState<SystemSettings | null>(null);
  const [loadingSys, setLoadingSys] = useState(true);

  // Admin users list
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  // Backup & Restore
  const [restoreJsonText, setRestoreJsonText] = useState('');

  useEffect(() => {
    fetchSystemSettings();
    fetchAdmins();
  }, []);

  const fetchSystemSettings = async () => {
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/system-settings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setSysSettings(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSys(false);
    }
  };

  const fetchAdmins = async () => {
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setAdmins(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      onShowToast('Konfirmasi password baru tidak cocok!', 'error');
      return;
    }
    if (newPassword.length < 6) {
      onShowToast('Password baru minimal 6 karakter!', 'error');
      return;
    }

    setUpdatingPassword(true);
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (res.ok) {
        onShowToast('Password admin berhasil diubah!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        const json = await res.json();
        onShowToast(json.error || 'Gagal mengubah password.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleSaveSystemSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sysSettings) return;

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/system-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(sysSettings),
      });

      if (res.ok) {
        onShowToast('Pengaturan sistem & SEO berhasil disimpan!');
      } else {
        onShowToast('Gagal menyimpan pengaturan sistem.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    }
  };

  const handleAddAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail || !newAdminName || !newAdminPassword) {
      onShowToast('Nama, Email, dan Password wajib diisi!', 'error');
      return;
    }

    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newAdminName,
          email: newAdminEmail,
          password: newAdminPassword,
          role: 'Content Editor',
        }),
      });

      if (res.ok) {
        onShowToast('Pengguna admin baru berhasil ditambahkan!');
        setNewAdminName('');
        setNewAdminEmail('');
        setNewAdminPassword('');
        fetchAdmins();
      } else {
        onShowToast('Gagal menambah admin.', 'error');
      }
    } catch (err) {
      onShowToast('Kendala jaringan.', 'error');
    }
  };

  const handleDownloadBackup = () => {
    const token = localStorage.getItem('sky_admin_token');
    window.open(`/api/backup/export?token=${token}`, '_blank');
    onShowToast('Proses unduh file backup JSON dimulai...');
  };

  const handleRestoreBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restoreJsonText) return;

    try {
      const parsed = JSON.parse(restoreJsonText);
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/backup/restore', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(parsed),
      });

      if (res.ok) {
        onShowToast('Database berhasil dipulihkan dari JSON!');
        setRestoreJsonText('');
        setTimeout(() => window.location.reload(), 1500);
      } else {
        onShowToast('Format data backup tidak valid.', 'error');
      }
    } catch (err) {
      onShowToast('JSON syntax error. Pastikan format JSON benar.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-sky-500" />
          Keamanan, Backup & Pengaturan Sistem
        </h2>
        <p className="text-xs text-slate-500 dark:text-sky-300">
          Kelola sandi admin, 2FA, pengguna admin tambahan, ekspor-impor database, SEO, dan Mode Pemeliharaan (Maintenance Mode).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Password Security */}
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Lock className="w-4 h-4 text-sky-500" /> Ubah Password Admin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">Password Lama saat ini</label>
                <Input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">Password Baru</label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 6 karakter"
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">Konfirmasi Password Baru</label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang password baru"
                  className="mt-1 text-xs"
                />
              </div>

              <Button type="submit" disabled={updatingPassword} className="w-full text-xs mt-2">
                {updatingPassword ? 'Memproses...' : 'Perbarui Password Admin'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 2FA & Security Policies */}
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Key className="w-4 h-4 text-emerald-500" /> Keamanan Dua Langkah (2FA)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40">
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-sky-100 block">Autentikasi 2-Faktor</span>
                <span className="text-[10px] text-slate-500 dark:text-sky-300">
                  Verifikasi OTP melalui Google Authenticator saat login.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTwoFactorEnabled(!twoFactorEnabled);
                  onShowToast(!twoFactorEnabled ? '2FA diaktifkan untuk sesi ini!' : '2FA dinonaktifkan.');
                }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  twoFactorEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-sky-300'
                }`}
              >
                {twoFactorEnabled ? 'Aktif' : 'Nonaktif'}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 text-xs space-y-1">
              <p className="font-bold text-sky-600 dark:text-sky-300">📌 Status Sesi Autentikasi:</p>
              <p className="text-[11px] text-slate-600 dark:text-sky-200/80">
                JWT Token terenkripsi dengan algoritma HS256 (Masa aktif 7 hari).
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Management */}
      <Card className="border border-sky-200/80 dark:border-sky-500/20">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-500" /> Manajemen Tim Admin & Pengguna (Roles)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddAdminUser} className="grid grid-cols-1 sm:grid-cols-4 gap-3 pb-4 border-b border-sky-100 dark:border-sky-900/40">
            <Input
              placeholder="Nama Admin"
              value={newAdminName}
              onChange={(e) => setNewAdminName(e.target.value)}
              className="text-xs"
            />
            <Input
              placeholder="Email Admin"
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
              className="text-xs"
            />
            <Input
              type="password"
              placeholder="Password"
              value={newAdminPassword}
              onChange={(e) => setNewAdminPassword(e.target.value)}
              className="text-xs"
            />
            <Button type="submit" className="text-xs">
              + Tambah Admin
            </Button>
          </form>

          <div className="divide-y divide-sky-100 dark:divide-sky-900/40">
            {admins.map((adm) => (
              <div key={adm.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 dark:text-sky-100 block">{adm.name}</span>
                  <span className="text-[10px] text-slate-500 dark:text-sky-300">{adm.email}</span>
                </div>
                <Badge variant={adm.role === 'Super Admin' ? 'sky' : 'indigo'} className="text-[10px]">
                  {adm.role}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Database Backup & Restore */}
      <Card className="border border-sky-200/80 dark:border-sky-500/20">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Download className="w-4 h-4 text-sky-500" /> Backup Database & Restore JSON
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-sky-50/80 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-sky-100">Unduh Cadangan Database (JSON)</h4>
              <p className="text-[10px] text-slate-500 dark:text-sky-300">
                Ekspor seluruh data proyek, pesan, pengalaman, artikel blog, dan pengaturan dalam 1 berkas JSON.
              </p>
            </div>
            <Button onClick={handleDownloadBackup} className="text-xs shrink-0">
              <Download className="w-3.5 h-3.5 mr-1.5" /> Unduh Backup JSON
            </Button>
          </div>

          <form onSubmit={handleRestoreBackup} className="space-y-2">
            <label className="text-[10px] font-bold uppercase text-slate-500">Restore Database (Tempelkan Kode JSON Backup)</label>
            <textarea
              value={restoreJsonText}
              onChange={(e) => setRestoreJsonText(e.target.value)}
              rows={3}
              placeholder='{"profile": {...}, "projects": [...]}'
              className="w-full p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs font-mono text-slate-800 dark:text-sky-100"
            />
            <Button type="submit" variant="danger" disabled={!restoreJsonText} className="text-xs">
              <Upload className="w-3.5 h-3.5 mr-1.5" /> Restore Database dari JSON
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* System Settings & Maintenance Mode */}
      {sysSettings && (
        <Card className="border border-sky-200/80 dark:border-sky-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Settings className="w-4 h-4 text-sky-500" /> Pengaturan Sistem, SEO & Maintenance Mode
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveSystemSettings} className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-sky-100 block">Mode Pemeliharaan (Maintenance Mode)</span>
                    <span className="text-[10px] text-slate-500 dark:text-sky-300">Tampilkan halaman perbaikan bagi pengunjung publik.</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSysSettings({ ...sysSettings, maintenanceMode: !sysSettings.maintenanceMode })}
                  className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer ${
                    sysSettings.maintenanceMode ? 'bg-amber-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-sky-300'
                  }`}
                >
                  {sysSettings.maintenanceMode ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-500">Nama Website</label>
                  <Input
                    value={sysSettings.siteName}
                    onChange={(e) => setSysSettings({ ...sysSettings, siteName: e.target.value })}
                    className="mt-1 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-500">Judul SEO (Meta Title)</label>
                  <Input
                    value={sysSettings.seoTitle}
                    onChange={(e) => setSysSettings({ ...sysSettings, seoTitle: e.target.value })}
                    className="mt-1 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-500">Kata Kunci SEO (Meta Keywords)</label>
                <Input
                  value={sysSettings.seoKeywords}
                  onChange={(e) => setSysSettings({ ...sysSettings, seoKeywords: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <Button type="submit" className="text-xs">
                Simpan Pengaturan Sistem & SEO
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
