import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Play, RotateCcw, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { playUiSound, toggleAudioMute, isAudioMuted } from '../../utils/audio.js';

interface CommandOutput {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const TerminalSection: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'welcome',
      output: (
        <div className="space-y-1 text-cyan-300">
          <p className="font-bold text-sky-400">⚡ Selamat Datang di SkyCLI Interactive Terminal v2.6.0</p>
          <p className="text-slate-300">Ketik <span className="text-cyan-400 font-bold font-mono">help</span> untuk melihat daftar perintah interaktif yang tersedia.</p>
        </div>
      ),
    },
  ]);
  const [muted, setMuted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleToggleAudio = () => {
    const isNowMuted = toggleAudioMute();
    setMuted(isNowMuted);
    playUiSound('click');
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    playUiSound('terminal');

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1.5 text-xs font-mono text-slate-300">
            <p className="text-cyan-400 font-bold">📌 Daftar Perintah SkyCLI:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
              <div><span className="text-sky-400 font-bold">whoami</span> - Informasi singkat pengembang</div>
              <div><span className="text-sky-400 font-bold">skills</span> - Ringkasan keahlian & tech stack</div>
              <div><span className="text-sky-400 font-bold">projects</span> - Proyek unggulan terbaru</div>
              <div><span className="text-sky-400 font-bold">contact</span> - Kontak & tautan media sosial</div>
              <div><span className="text-sky-400 font-bold">quote</span> - Kutipan inspirasi software engineering</div>
              <div><span className="text-sky-400 font-bold">matrix</span> - Animasi digital stream simulation</div>
              <div><span className="text-sky-400 font-bold">clear</span> - Bersihkan layar terminal</div>
              <div><span className="text-sky-400 font-bold">audio</span> - Sakelar audio UI suara interaktif</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="p-3 bg-sky-950/40 rounded-xl border border-cyan-500/30 text-xs font-mono text-cyan-200 space-y-1">
            <p className="text-cyan-400 font-bold">👤 Adrian Pratama — Senior Full-Stack & AI Architect (2026)</p>
            <p className="text-slate-300">Spesialisasi: Cloud Architecture, High-Performance React/Node, AI Agents & Microservices.</p>
            <p className="text-sky-400">Pengalaman: 6+ Tahun | 45+ Proyek Terselesaikan | 100% Client Satisfaction</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-2 text-xs font-mono text-slate-200">
            <p className="text-cyan-400 font-bold">🚀 Key Technical Capabilities:</p>
            <p>• <span className="text-sky-300 font-bold">Frontend:</span> React 19, TypeScript, Tailwind CSS v4, Next.js, Motion</p>
            <p>• <span className="text-cyan-300 font-bold">Backend:</span> Node.js, Express, Go, Python, GraphQL, REST APIs</p>
            <p>• <span className="text-blue-300 font-bold">Cloud & DevOps:</span> Google Cloud Platform, AWS, Docker, Kubernetes, CI/CD</p>
            <p>• <span className="text-emerald-300 font-bold">Database:</span> PostgreSQL, Firestore, Redis, MongoDB, Supabase</p>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs font-mono text-slate-200">
            <p className="text-cyan-400 font-bold">💼 Selected Featured Works:</p>
            <div className="p-2 rounded bg-black/50 border border-sky-500/20">
              <span className="text-sky-400 font-bold">[1] CloudScale Analytics Platform</span>
              <p className="text-[11px] text-slate-400">Real-time telemetry dashboard handling 1M+ requests/day.</p>
            </div>
            <div className="p-2 rounded bg-black/50 border border-sky-500/20">
              <span className="text-cyan-400 font-bold">[2] SkyAI Autonomous Agent</span>
              <p className="text-[11px] text-slate-400">GenAI agent powered by Gemini 2.5 API & vector store RAG.</p>
            </div>
            <div className="p-2 rounded bg-black/50 border border-sky-500/20">
              <span className="text-teal-400 font-bold">[3] NextPay FinTech Wallet</span>
              <p className="text-[11px] text-slate-400">Secure PCI-DSS compliant microservice payment portal.</p>
            </div>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs font-mono text-sky-200">
            <p className="text-cyan-400 font-bold">📬 Direct Channels:</p>
            <p>• Email: <a href="mailto:adrian@skystudio.dev" className="underline text-sky-400">adrian@skystudio.dev</a></p>
            <p>• GitHub: <a href="https://github.com" target="_blank" rel="noreferrer" className="underline text-cyan-400">github.com/adrian-sky</a></p>
            <p>• LinkedIn: <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="underline text-blue-400">linkedin.com/in/adrian-pratama</a></p>
            <p>• WhatsApp: <a href="https://wa.me/628123456789" target="_blank" rel="noreferrer" className="underline text-emerald-400">+62 812-3456-7890</a></p>
          </div>
        );
        break;

      case 'quote':
        const quotes = [
          '"Simplicity is prerequisite for reliability." — Edsger W. Dijkstra',
          '"Make it work, make it right, make it fast." — Kent Beck',
          '"First, solve the problem. Then, write the code." — John Johnson',
          '"Code is like humor. When you have to explain it, it’s bad." — Cory House',
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        outputNode = <p className="text-xs font-mono italic text-cyan-300">💬 {randomQuote}</p>;
        break;

      case 'matrix':
        outputNode = (
          <div className="p-3 bg-black rounded-xl border border-emerald-500/40 text-emerald-400 font-mono text-[10px] space-y-1 overflow-hidden">
            <p className="animate-pulse font-bold">System Override: Matrix Digital Stream Active...</p>
            <p className="truncate">01000001 01000100 01010010 01001001 01000001 01001110 00100000 01010011 01001011 01011001</p>
            <p className="truncate text-cyan-400">REACT 19 • GEMINI 2.5 • GO • DOCKER • CLOUD RUN • KUBERNETES</p>
            <p className="truncate text-emerald-300">01100011 01101111 01100100 01100101 00100000 01101001 01110011 00100000 01100001 01110010 01110100</p>
          </div>
        );
        break;

      case 'audio':
        const isMutedNow = toggleAudioMute();
        setMuted(isMutedNow);
        outputNode = (
          <p className="text-xs font-mono text-cyan-300">
            🔊 Suara Efek UI sekarang: <span className="font-bold text-sky-400">{isMutedNow ? 'NONAKTIF' : 'AKTIF'}</span>
          </p>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        outputNode = (
          <p className="text-xs font-mono text-rose-400">
            Perintah &apos;<span className="font-bold">{cmd}</span>&apos; tidak dikenali. Ketik <span className="font-bold text-cyan-300">help</span> untuk panduan.
          </p>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        command: input,
        output: outputNode,
      },
    ]);
    setInput('');
  };

  const handleQuickCmd = (cmd: string) => {
    setInput(cmd);
    inputRef.current?.focus();
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
          Interactive CLI Sandbox
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-sky-50">
          Terminal Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">SkyCLI</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-sky-300 max-w-2xl mx-auto">
          Jelajahi portofolio secara langsung melalui perintah konsol CLI retro-futuristik.
        </p>
      </div>

      {/* Terminal Window Box */}
      <div className="max-w-4xl mx-auto rounded-2xl bg-[#030712] border border-cyan-500/30 shadow-[0_0_40px_rgba(14,165,233,0.12)] overflow-hidden font-mono">
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-[#080e1e] border-b border-cyan-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-[11px] font-bold text-cyan-400/80 ml-2">
              visitor@adrian-sky-portfolio: ~ (bash)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleAudio}
              className="text-cyan-400/80 hover:text-cyan-300 transition-colors p-1"
              title={muted ? 'Buka Suara' : 'Mute Suara'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>
            <button
              onClick={() => {
                setHistory([]);
                playUiSound('click');
              }}
              className="text-slate-400 hover:text-cyan-300 transition-colors p-1"
              title="Reset Terminal"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Terminal Content Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[380px] overflow-y-auto text-xs sm:text-sm">
          {history.map((item) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 font-bold">visitor@adrian:~$</span>
                <span className="text-slate-100 font-semibold">{item.command}</span>
              </div>
              <div className="pl-4 border-l-2 border-cyan-500/30 py-0.5">{item.output}</div>
            </div>
          ))}

          {/* Interactive Form Line */}
          <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
            <span className="text-cyan-400 font-bold shrink-0">visitor@adrian:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik 'help'..."
              className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono text-xs sm:text-sm focus:ring-0 p-0"
              autoFocus
            />
            <button type="submit" className="text-cyan-400 hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5" />
            </button>
          </form>

          <div ref={bottomRef} />
        </div>

        {/* Terminal Footer Chips */}
        <div className="p-3 bg-[#080e1e]/90 border-t border-cyan-500/20 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-slate-400 font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Quick Commands:
          </span>
          {['help', 'whoami', 'skills', 'projects', 'contact', 'matrix', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleQuickCmd(cmd)}
              className="px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all cursor-pointer font-bold"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
