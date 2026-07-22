import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Sparkles, User, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button.js';

interface MessageItem {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

export const AiChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Halo! Saya SkyAI Assistant. Ada yang ingin Anda tanyakan seputar pengalaman, tech stack, atau proyek Adrian Pratama?',
    },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: MessageItem = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      const aiReply: MessageItem = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply || 'Maaf, tidak dapat mengambil respon dari SkyAI.',
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: 'Terjadi kendala koneksi. Silakan coba lagi atau gunakan form kontak langsung.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 text-white shadow-xl shadow-sky-500/30 border border-sky-300/40 cursor-pointer font-bold text-xs"
      >
        <Sparkles className="w-4 h-4 animate-spin text-amber-200" />
        <span>Ask SkyAI Assistant</span>
      </motion.button>

      {/* Floating Chat Drawer Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-20 left-6 z-50 w-80 sm:w-96 rounded-2xl bg-white/95 dark:bg-[#111827]/95 backdrop-blur-2xl border border-sky-200/80 dark:border-sky-500/30 shadow-2xl overflow-hidden flex flex-col h-[450px]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-xl bg-white/20 backdrop-blur-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">SkyAI Portfolio Copilot</h4>
                  <p className="text-[10px] text-sky-100">Powered by Gemini 2.5 Flash</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg hover:bg-white/20 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-sky-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-sky-500 text-white rounded-br-xs'
                        : 'bg-sky-100/80 dark:bg-sky-950/80 text-slate-800 dark:text-sky-100 border border-sky-200/60 dark:border-sky-800/60 rounded-bl-xs'
                    }`}
                  >
                    {m.text}
                  </div>

                  {m.sender === 'user' && (
                    <div className="w-6 h-6 rounded-lg bg-slate-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-sky-500 font-medium">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>SkyAI sedang berpikir...</span>
                </div>
              )}
            </div>

            {/* Form Input */}
            <form onSubmit={handleSend} className="p-3 border-t border-sky-100 dark:border-sky-900/50 flex items-center gap-2">
              <input
                type="text"
                placeholder="Tanyakan keahlian / proyek Adrian..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-sky-50/80 dark:bg-slate-900/80 border border-sky-200/80 dark:border-sky-500/20 text-xs text-slate-900 dark:text-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2 rounded-xl bg-sky-500 text-white disabled:opacity-50 hover:bg-sky-600 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
