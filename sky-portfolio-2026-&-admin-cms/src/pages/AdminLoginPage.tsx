import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Mail, Lock, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/Card.js';
import { Input } from '../components/ui/Input.js';
import { Button } from '../components/ui/Button.js';
import { useAuth } from '../context/AuthContext.js';
import { useToast } from '../components/ui/Toast.js';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
  onExit: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess, onExit }) => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('admin@skyportfolio.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.token, data.user);
        showToast(`Selamat datang kembali, ${data.user.name}!`, 'success');
        onLoginSuccess();
      } else {
        setError(data.error || 'Login gagal.');
      }
    } catch (err) {
      setError('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    setEmail('admin@skyportfolio.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-slate-900 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="w-full max-w-md z-10 relative">
        <button
          onClick={onExit}
          className="inline-flex items-center gap-2 mb-6 text-xs font-semibold text-sky-300 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Website Portofolio</span>
        </button>

        <Card className="p-8 shadow-2xl bg-slate-900/80 border-sky-500/30">
          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-sky-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              Admin CMS Login
            </h2>
            <p className="text-xs text-sky-200/70">
              Masuk ke Sky Control Center untuk mengelola proyek & inbox.
            </p>
          </div>

          {error && (
            <div className="p-3 mb-6 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Admin *"
              type="email"
              icon={<Mail className="w-4 h-4" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password *"
              type="password"
              icon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full mt-2"
            >
              Masuk Ke Admin CMS
            </Button>
          </form>

          {/* Quick Demo Login Preset helper */}
          <div className="mt-6 pt-6 border-t border-sky-900/50 text-center space-y-3">
            <button
              onClick={handleQuickDemoLogin}
              className="w-full py-2 px-3 rounded-xl bg-sky-950/80 hover:bg-sky-900/80 border border-sky-800/80 text-sky-300 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Isi Kredensial Demo Admin</span>
            </button>
            <p className="text-[10px] text-sky-400/80">
              Default: <code className="text-sky-200 font-mono">admin@skyportfolio.com</code> / <code className="text-sky-200 font-mono">admin123</code>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
