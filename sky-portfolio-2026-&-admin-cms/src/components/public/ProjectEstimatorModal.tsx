import React, { useState } from 'react';
import { Calculator, Check, Send, Sparkles, ShieldCheck, Clock, DollarSign } from 'lucide-react';
import { Modal } from '../ui/Modal.js';
import { Button } from '../ui/Button.js';
import { playUiSound } from '../../utils/audio.js';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendInquiry?: (message: string) => void;
}

interface ServiceOption {
  id: string;
  name: string;
  basePriceIdr: number;
  baseDays: number;
}

interface FeatureOption {
  id: string;
  name: string;
  priceIdr: number;
  days: number;
}

const SERVICE_TYPES: ServiceOption[] = [
  { id: 'fullstack', name: 'Full-Stack Web App (React 19 + Node/Go)', basePriceIdr: 12000000, baseDays: 14 },
  { id: 'ai_genai', name: 'AI Integration & Gemini Agent System', basePriceIdr: 10000000, baseDays: 10 },
  { id: 'mobile', name: 'Mobile App (React Native / iOS & Android)', basePriceIdr: 15000000, baseDays: 20 },
  { id: 'cloud_devops', name: 'Cloud DevOps, Docker & CI/CD Pipeline', basePriceIdr: 8000000, baseDays: 7 },
  { id: 'consulting', name: 'Software Architecture & Code Audit', basePriceIdr: 5000000, baseDays: 4 },
];

const EXTRA_FEATURES: FeatureOption[] = [
  { id: 'auth_roles', name: 'Autentikasi User & Multi-Role Security', priceIdr: 2500000, days: 3 },
  { id: 'cms_admin', name: 'Admin CMS Control Panel Custom', priceIdr: 3500000, days: 4 },
  { id: 'payment', name: 'Payment Gateway (Midtrans / Stripe)', priceIdr: 3000000, days: 3 },
  { id: 'realtime', name: 'Real-time WebSockets & Live Chat', priceIdr: 3000000, days: 4 },
  { id: 'analytics', name: 'Custom Analytics & Charting', priceIdr: 2000000, days: 2 },
  { id: 'multilang', name: 'Multi-language (Dua Bahasa ID/EN)', priceIdr: 1500000, days: 2 },
];

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({
  isOpen,
  onClose,
  onSendInquiry,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceOption>(SERVICE_TYPES[0]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth_roles', 'cms_admin']);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');

  const toggleFeature = (id: string) => {
    playUiSound('click');
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    const extraPrice = selectedFeatures.reduce((acc, featId) => {
      const feat = EXTRA_FEATURES.find((f) => f.id === featId);
      return acc + (feat?.priceIdr || 0);
    }, 0);

    const extraDays = selectedFeatures.reduce((acc, featId) => {
      const feat = EXTRA_FEATURES.find((f) => f.id === featId);
      return acc + (feat?.days || 0);
    }, 0);

    const totalPrice = selectedService.basePriceIdr + extraPrice;
    const totalDays = selectedService.baseDays + extraDays;

    return { totalPrice, totalDays };
  };

  const { totalPrice, totalDays } = calculateTotal();

  const handleSendProposalWhatsApp = () => {
    playUiSound('success');
    const featureNames = EXTRA_FEATURES.filter((f) => selectedFeatures.includes(f.id))
      .map((f) => f.name)
      .join(', ');

    const text = `Halo Adrian, saya tertarik mengajukan proyek:
- Layanan: ${selectedService.name}
- Fitur Tambahan: ${featureNames || 'Tidak ada'}
- Estimasi Biaya: Rp ${totalPrice.toLocaleString('id-ID')}
- Estimasi Waktu: ~${totalDays} hari kerja
- Nama/Kontak: ${clientName || 'Calon Klien'} (${clientContact || '-'})

Mohon diskusi kelanjutan proposal ini. Terima kasih!`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/628123456789?text=${encoded}`, '_blank');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Kalkulator Estimasi Biaya & Layanan Proyek">
      <div className="space-y-5 text-xs">
        {/* Header Intro */}
        <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-sky-50">Estimator Anggaran Proyek Transparent 2026</h4>
            <p className="text-[11px] text-slate-500 dark:text-sky-300">
              Pilih spesifikasi layanan dan fitur tambahan untuk melihat perhitungan estimasi harga dan timeline.
            </p>
          </div>
        </div>

        {/* Step 1: Select Service Type */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            1. Pilih Jenis Layanan Utama
          </label>
          <div className="grid grid-cols-1 gap-2">
            {SERVICE_TYPES.map((service) => {
              const isSelected = selectedService.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    playUiSound('click');
                    setSelectedService(service);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 text-sky-50 shadow-md shadow-cyan-500/10'
                      : 'bg-white/40 dark:bg-[#030712]/60 border-sky-100 dark:border-cyan-500/20 text-slate-700 dark:text-sky-200 hover:border-cyan-400/50'
                  }`}
                >
                  <div>
                    <span className="font-bold block">{service.name}</span>
                    <span className="text-[10px] text-slate-500 dark:text-sky-300">
                      Basis pengerjaan: ~{service.baseDays} hari kerja
                    </span>
                  </div>
                  <span className="font-mono font-bold text-cyan-400 shrink-0">
                    Rp {service.basePriceIdr.toLocaleString('id-ID')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Extra Features */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            2. Tambah Modul Fitur Spesifik
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {EXTRA_FEATURES.map((feat) => {
              const checked = selectedFeatures.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => toggleFeature(feat.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    checked
                      ? 'bg-cyan-500/15 border-cyan-400 text-sky-50'
                      : 'bg-white/40 dark:bg-[#030712]/60 border-sky-100 dark:border-cyan-500/20 text-slate-700 dark:text-sky-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                        checked ? 'bg-cyan-400 border-cyan-400 text-black' : 'border-slate-500'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="text-[11px] font-semibold">{feat.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400">
                    +Rp {(feat.priceIdr / 1000000).toFixed(1)}jt
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Total Calculation Display Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-950 via-[#030712] to-cyan-950 border border-cyan-400/40 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1 font-semibold">
              <Clock className="w-3.5 h-3.5 text-cyan-400" /> Estimasi Waktu Pengerjaan
            </span>
            <span className="font-mono font-bold text-cyan-400">~{totalDays} Hari Kerja</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-cyan-500/30">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Estimasi Anggaran</span>
              <span className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-white font-mono">
                Rp {totalPrice.toLocaleString('id-ID')}
              </span>
            </div>

            <Button onClick={handleSendProposalWhatsApp} className="text-xs font-bold px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white border-none">
              <Send className="w-3.5 h-3.5 mr-1" /> Kirim via WA
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
