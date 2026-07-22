import React, { useState } from 'react';
import { Mail, Search, Check, Trash2, Eye, Calendar, User, ArrowLeft, Send } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { Modal } from '../ui/Modal.js';
import { useToast } from '../ui/Toast.js';
import { Message } from '../../types/portfolio.js';

interface InboxManagerProps {
  messages: Message[];
  onRefresh: () => void;
  token: string | null;
}

export const InboxManager: React.FC<InboxManagerProps> = ({ messages, onRefresh, token }) => {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [activeMessage, setActiveMessage] = useState<Message | null>(null);
  const [deletingMsg, setDeletingMsg] = useState<Message | null>(null);
  const [loading, setLoading] = useState(false);

  const filteredMessages = messages.filter((m) => {
    const matchFilter =
      filter === 'all' || (filter === 'unread' && !m.read) || (filter === 'read' && m.read);
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleToggleRead = async (id: string, currentReadStatus: boolean) => {
    try {
      const res = await fetch(`/api/messages/${id}/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ read: !currentReadStatus }),
      });

      if (res.ok) {
        showToast(`Status pesan diperbarui.`, 'success');
        if (activeMessage && activeMessage.id === id) {
          setActiveMessage({ ...activeMessage, read: !currentReadStatus });
        }
        onRefresh();
      }
    } catch (err) {
      showToast('Gagal memperbarui status pesan.', 'error');
    }
  };

  const handleDeleteMessage = async () => {
    if (!deletingMsg) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/messages/${deletingMsg.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        showToast('Pesan berhasil dihapus.', 'success');
        setDeletingMsg(null);
        if (activeMessage?.id === deletingMsg.id) {
          setActiveMessage(null);
        }
        onRefresh();
      } else {
        showToast('Gagal menghapus pesan.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan jaringan.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-sky-50">
            Inbox Pesan Masuk
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-400">
            Total {messages.length} pesan ({messages.filter((m) => !m.read).length} belum dibaca)
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Cari nama, email, subjek..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-sky-200/80 dark:border-sky-500/20 text-xs text-slate-900 dark:text-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'all' ? 'bg-sky-500 text-white' : 'bg-sky-100/50 dark:bg-sky-950/50 text-slate-600 dark:text-sky-300'
            }`}
          >
            Semua ({messages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'unread' ? 'bg-sky-500 text-white' : 'bg-sky-100/50 dark:bg-sky-950/50 text-slate-600 dark:text-sky-300'
            }`}
          >
            Belum Dibaca ({messages.filter((m) => !m.read).length})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              filter === 'read' ? 'bg-sky-500 text-white' : 'bg-sky-100/50 dark:bg-sky-950/50 text-slate-600 dark:text-sky-300'
            }`}
          >
            Sudah Dibaca ({messages.filter((m) => m.read).length})
          </button>
        </div>
      </Card>

      {/* Inbox Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredMessages.map((msg) => (
            <Card
              key={msg.id}
              onClick={() => {
                setActiveMessage(msg);
                if (!msg.read) handleToggleRead(msg.id, false);
              }}
              className={`p-4 cursor-pointer transition-all ${
                activeMessage?.id === msg.id
                  ? 'border-sky-500 ring-2 ring-sky-400/40 bg-sky-50/90 dark:bg-sky-950/80'
                  : ''
              } ${!msg.read ? 'border-l-4 border-l-sky-500 font-bold' : ''}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900 dark:text-sky-100 truncate">
                  {msg.name}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-sky-400 shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString('id-ID', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <p className="text-xs font-semibold text-sky-600 dark:text-sky-300 truncate">
                {msg.subject}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-sky-300/70 line-clamp-2 mt-1">
                {msg.message}
              </p>
            </Card>
          ))}

          {filteredMessages.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-sky-400">
              Tidak ada pesan dalam kategori ini.
            </div>
          )}
        </div>

        {/* Message Detail Reader Pane */}
        <div className="lg:col-span-7">
          {activeMessage ? (
            <Card className="p-6 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-sky-100 dark:border-sky-900/40">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100">
                    {activeMessage.subject}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-sky-400 mt-0.5">
                    Dari: <span className="font-semibold text-slate-800 dark:text-sky-200">{activeMessage.name}</span> ({activeMessage.email})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleRead(activeMessage.id, activeMessage.read)}
                    className="p-2 rounded-lg bg-sky-100/60 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300 hover:bg-sky-200 transition-colors"
                    title={activeMessage.read ? 'Tandai Belum Dibaca' : 'Tandai Sudah Dibaca'}
                  >
                    <Check className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeletingMsg(activeMessage)}
                    className="p-2 rounded-lg bg-rose-100/60 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 hover:bg-rose-200 transition-colors"
                    title="Hapus Pesan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-sky-50/60 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-xs text-slate-800 dark:text-sky-100 leading-relaxed whitespace-pre-wrap">
                {activeMessage.message}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-sky-100 dark:border-sky-900/40 text-xs">
                <span className="text-slate-400 dark:text-sky-400">
                  Waktu: {new Date(activeMessage.createdAt).toLocaleString('id-ID')}
                </span>

                <Button
                  variant="primary"
                  size="sm"
                  icon={<Send className="w-3.5 h-3.5" />}
                  onClick={() => window.open(`mailto:${activeMessage.email}?subject=Re: ${activeMessage.subject}`)}
                >
                  Balas via Email
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center text-xs text-slate-500 dark:text-sky-400">
              Pilih salah satu pesan di sebelah kiri untuk membaca detail isinya.
            </Card>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingMsg}
        onClose={() => setDeletingMsg(null)}
        title="Hapus Pesan Masuk"
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <p className="text-slate-700 dark:text-sky-200">
            Hapus pesan dari <span className="font-bold">{deletingMsg?.name}</span> ({deletingMsg?.subject})?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setDeletingMsg(null)}>
              Batal
            </Button>
            <Button variant="danger" isLoading={loading} onClick={handleDeleteMessage}>
              Hapus Pesan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
