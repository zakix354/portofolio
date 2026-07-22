import React, { useState, useEffect } from 'react';
import { Award, ExternalLink, Calendar, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Certificate } from '../../types/portfolio.js';
import { Card } from '../ui/Card.js';
import { Modal } from '../ui/Modal.js';
import { playUiSound } from '../../utils/audio.js';

export const CertificatesSection: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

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

  if (loading || certificates.length === 0) return null;

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(6,182,212,0.15)]">
          <Award className="w-4 h-4 text-cyan-400" />
          Verified Badges & Licenses
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-sky-50">
          Sertifikasi & <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">Kredensial Resmi</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-sky-300 max-w-2xl mx-auto">
          Lisensi standar industri dari Google Cloud, AWS, Meta, dan penyedia sertifikasi global terverifikasi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <Card
            key={cert.id}
            onClick={() => {
              playUiSound('click');
              setSelectedCert(cert);
            }}
            className="group hover:border-cyan-400/60 transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-16 h-16 rounded-2xl object-cover border border-cyan-500/30 p-1 bg-black/40 shadow-lg group-hover:scale-105 transition-transform"
                />
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified
                </span>
              </div>

              <div>
                <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block">
                  {cert.issuer}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-sky-50 line-clamp-2 mt-1">
                  {cert.title}
                </h3>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-[#030712]/80 border-t border-sky-100 dark:border-cyan-500/20 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-sky-300 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {cert.issueDate}
              </span>

              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs font-bold text-cyan-400 hover:text-sky-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
              >
                Verifikasi <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </Card>
        ))}
      </div>

      {/* Certificate Modal View */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title="Detail Sertifikasi Terverifikasi"
        >
          <div className="space-y-4 text-center p-2">
            <img
              src={selectedCert.imageUrl}
              alt={selectedCert.title}
              className="w-32 h-32 mx-auto rounded-3xl object-cover border-2 border-cyan-400/50 p-2 bg-black shadow-2xl"
            />
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                {selectedCert.issuer}
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-sky-50 mt-1">
                {selectedCert.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-sky-300 mt-1 flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Diterbitkan pada {selectedCert.issueDate}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-cyan-500/20">
              <a
                href={selectedCert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition-transform"
              >
                <ExternalLink className="w-4 h-4" /> Buka Laman Kredensial Credly/Penerbit
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
