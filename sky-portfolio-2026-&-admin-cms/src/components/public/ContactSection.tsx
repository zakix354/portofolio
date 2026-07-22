import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, MessageSquare, CheckCircle2, Clock, Calendar } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Input, Textarea } from '../ui/Input.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { useToast } from '../ui/Toast.js';
import { ProfileInfo } from '../../types/portfolio.js';

interface ContactSectionProps {
  profile: ProfileInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Nama lengkap wajib diisi.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Email tidak valid.';
    if (!form.subject.trim()) errs.subject = 'Subjek pesan wajib diisi.';
    if (!form.message.trim() || form.message.length < 10) errs.message = 'Pesan minimal 10 karakter.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        showToast('Pesan Anda berhasil terkirim ke Admin Inbox!', 'success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        const data = await res.json();
        showToast(data.error || 'Gagal mengirim pesan.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <Badge variant="sky" icon={<MessageSquare className="w-3.5 h-3.5" />}>
            Hubungi Saya
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-sky-50 tracking-tight">
            Mari Berkolaborasi & Diskusi
          </h2>
          <p className="text-slate-600 dark:text-sky-200/70 text-sm sm:text-base">
            Kirimkan pesan mengenai tawaran pekerjaan, proyek konsultasi, atau kolaborasi open-source.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-sky-100 mb-6">
                Kontak Langsung
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
                      Email Resmi
                    </h4>
                    <p className="text-sm font-semibold text-slate-900 dark:text-sky-100 mt-0.5">
                      {profile.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-100 dark:bg-cyan-900/60 text-cyan-600 dark:text-cyan-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
                      Lokasi Utama
                    </h4>
                    <p className="text-sm font-semibold text-slate-900 dark:text-sky-100 mt-0.5">
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-300">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
                      Waktu Respon
                    </h4>
                    <p className="text-sm font-semibold text-slate-900 dark:text-sky-100 mt-0.5">
                      Kurang dari 24 jam (Senin - Sabtu)
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-sky-500/10 via-cyan-500/5 to-transparent border-sky-300/40 dark:border-sky-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-sky-500" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-sky-100">
                  Jadwalkan Virtual Meeting
                </h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-sky-200/80 mb-4 leading-relaxed">
                Ingin diskusi teknis lebih mendalam? Kirimkan pesan di samping untuk mengatur sesi Google Meet/Zoom.
              </p>
              <Badge variant="emerald">Sesi Diskusi Gratis 30 Menit</Badge>
            </Card>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Nama Lengkap *"
                    placeholder="Contoh: Budi Santoso"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    error={errors.name}
                  />

                  <Input
                    label="Email Anda *"
                    type="email"
                    placeholder="budi@perusahaan.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    error={errors.email}
                  />
                </div>

                <Input
                  label="Subjek / Topik *"
                  placeholder="Tawaran Proyek, Diskusi Konsultasi, Karir..."
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  error={errors.subject}
                />

                <Textarea
                  label="Isi Pesan *"
                  placeholder="Tuliskan detail kebutuhan proyek atau pesan Anda secara singkat..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  error={errors.message}
                  rows={5}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={loading}
                  icon={<Send className="w-4 h-4" />}
                  className="w-full sm:w-auto"
                >
                  Kirim Pesan Sekarang
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
