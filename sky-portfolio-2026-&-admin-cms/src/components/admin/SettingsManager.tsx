import React, { useState } from 'react';
import { User, Lock, Save, Download, KeyRound, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Input, Textarea } from '../ui/Input.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { useToast } from '../ui/Toast.js';
import { ProfileInfo } from '../../types/portfolio.js';

interface SettingsManagerProps {
  profile: ProfileInfo;
  onRefreshProfile: () => void;
  token: string | null;
}

export const SettingsManager: React.FC<SettingsManagerProps> = ({
  profile,
  onRefreshProfile,
  token,
}) => {
  const { showToast } = useToast();
  const [profileForm, setProfileForm] = useState<ProfileInfo>({ ...profile });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch('/api/portfolio-info/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileForm),
      });

      if (res.ok) {
        showToast('Profil pengembang berhasil diperbarui!', 'success');
        onRefreshProfile();
      } else {
        showToast('Gagal memperbarui profil.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('Password baru dan konfirmasi password tidak cocok.', 'error');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      showToast('Password baru minimal 6 karakter.', 'error');
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });

      if (res.ok) {
        showToast('Password admin berhasil diubah!', 'success');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        const data = await res.json();
        showToast(data.error || 'Gagal mengubah password.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-sky-50">
          Pengaturan Admin & Profil Pengembang
        </h2>
        <p className="text-xs text-slate-500 dark:text-sky-400">
          Atur informasi publik portofolio dan keamanan akun admin Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Info Form */}
        <div className="lg:col-span-7">
          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-sky-100 dark:border-sky-900/40">
              <User className="w-5 h-5 text-sky-500" />
              <h3 className="text-base font-bold text-slate-900 dark:text-sky-100">
                Informasi Profil Publik
              </h3>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Nama Lengkap *"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  required
                />

                <Input
                  label="Judul Profesi *"
                  value={profileForm.title}
                  onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email Publik *"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  required
                />

                <Input
                  label="Lokasi *"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  required
                />
              </div>

              <Textarea
                label="Bio Singkat (Hero Section) *"
                value={profileForm.shortBio}
                onChange={(e) => setProfileForm({ ...profileForm, shortBio: e.target.value })}
                rows={2}
                required
              />

              <Textarea
                label="Bio Lengkap (About Section) *"
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                rows={3}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="GitHub URL"
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                />

                <Input
                  label="LinkedIn URL"
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                />

                <Input
                  label="Twitter / X URL"
                  value={profileForm.twitter}
                  onChange={(e) => setProfileForm({ ...profileForm, twitter: e.target.value })}
                />
              </div>

              <Input
                label="Avatar Image URL *"
                value={profileForm.avatarUrl}
                onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
                required
              />

              <Button
                type="submit"
                variant="primary"
                isLoading={savingProfile}
                icon={<Save className="w-4 h-4" />}
              >
                Simpan Profil
              </Button>
            </form>
          </Card>
        </div>

        {/* Password & Security Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Change Password Card */}
          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-sky-100 dark:border-sky-900/40">
              <KeyRound className="w-5 h-5 text-sky-500" />
              <h3 className="text-base font-bold text-slate-900 dark:text-sky-100">
                Ubah Password Admin
              </h3>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <Input
                label="Password Saat Ini *"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                required
              />

              <Input
                label="Password Baru *"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                required
              />

              <Input
                label="Konfirmasi Password Baru *"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                required
              />

              <Button
                type="submit"
                variant="primary"
                isLoading={savingPassword}
                icon={<ShieldCheck className="w-4 h-4" />}
                className="w-full"
              >
                Ubah Password
              </Button>
            </form>
          </Card>

          {/* Quick System Credentials Info */}
          <Card className="p-6 space-y-3 bg-sky-50/60 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-sky-100 uppercase">
              Kredensial Default Admin
            </h4>
            <div className="text-xs space-y-1 text-slate-600 dark:text-sky-200">
              <p>Email: <code className="px-1.5 py-0.5 rounded bg-sky-200/60 dark:bg-sky-900 font-mono">admin@skyportfolio.com</code></p>
              <p>Password Default: <code className="px-1.5 py-0.5 rounded bg-sky-200/60 dark:bg-sky-900 font-mono">admin123</code></p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
