import React, { useState, useEffect } from 'react';
import { History, Shield, User, Clock, Terminal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Badge } from '../ui/Badge.js';
import { ActivityLog } from '../../types/portfolio.js';

export const ActivityLogManager: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/activity-logs', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setLogs(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getActionBadgeVariant = (action: ActivityLog['action']) => {
    switch (action) {
      case 'Login':
        return 'success';
      case 'Hapus Data':
        return 'danger';
      case 'Edit Data':
      case 'Perubahan Pengaturan':
        return 'warning';
      case 'Tambah Data':
      case 'Upload Media':
        return 'sky';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
          <History className="w-6 h-6 text-sky-500" />
          Log Aktivitas & Audit Trail
        </h2>
        <p className="text-xs text-slate-500 dark:text-sky-300">
          Riwayat lengkap perubahan data, sesi login, upload media, dan aktivitas admin.
        </p>
      </div>

      <Card className="border border-sky-200/80 dark:border-sky-500/20">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Terminal className="w-4 h-4 text-sky-500" /> Catatan Aktivitas Sistem ({logs.length} entri)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="text-center py-12 text-slate-400">Memuat log aktivitas...</div>
          ) : logs.length === 0 ? (
            <div className="text-center py-8 text-slate-400">Belum ada riwayat log.</div>
          ) : (
            <div className="divide-y divide-sky-100 dark:divide-sky-900/40">
              {logs.map((log) => (
                <div key={log.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 hover:bg-sky-50/50 dark:hover:bg-sky-950/30 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={getActionBadgeVariant(log.action) as any} className="text-[10px]">
                        {log.action}
                      </Badge>
                      <span className="text-xs font-bold text-slate-900 dark:text-sky-100">{log.details}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-500 dark:text-sky-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-sky-400" /> {log.user}
                      </span>
                      <span>•</span>
                      <span>IP: {log.ip}</span>
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-sky-400" />
                    {new Date(log.timestamp).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
