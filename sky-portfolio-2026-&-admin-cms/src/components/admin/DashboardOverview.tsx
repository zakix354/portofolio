import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { FolderGit2, Inbox, Eye, TrendingUp, Plus, Mail, Activity, ArrowUpRight } from 'lucide-react';
import { Card } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Badge } from '../ui/Badge.js';
import { DashboardStats } from '../../types/portfolio.js';
import { AdminTab } from './AdminSidebar.js';
import { Analytics3DIcon } from './Analytics3DIcon.js';
import { Media3DIcon } from './Media3DIcon.js';

interface DashboardOverviewProps {
  stats: DashboardStats | null;
  onNavigateTab: (tab: AdminTab) => void;
  onOpenAddProjectModal: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  stats,
  onNavigateTab,
  onOpenAddProjectModal,
}) => {
  if (!stats) {
    return (
      <div className="p-8 text-center text-slate-500 dark:text-sky-300">
        Memuat statistik dashboard...
      </div>
    );
  }

  const COLORS = ['#0284c7', '#06b6d4', '#3b82f6', '#6366f1', '#10b981'];

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Projects */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
              Total Proyek
            </span>
            <div className="p-2.5 rounded-xl bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300">
              <FolderGit2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <p className="text-3xl font-extrabold text-slate-900 dark:text-sky-50">
              {stats.totalProjects}
            </p>
            <Badge variant="emerald" icon={<ArrowUpRight className="w-3 h-3" />}>
              +2 bulan ini
            </Badge>
          </div>
        </Card>

        {/* Total Messages */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
              Inbox Messages
            </span>
            <div className="p-2.5 rounded-xl bg-cyan-100 dark:bg-cyan-900/60 text-cyan-600 dark:text-cyan-300">
              <Inbox className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <p className="text-3xl font-extrabold text-slate-900 dark:text-sky-50">
              {stats.totalMessages}
            </p>
            {stats.unreadMessages > 0 ? (
              <Badge variant="rose">{stats.unreadMessages} Belum dibaca</Badge>
            ) : (
              <Badge variant="sky">Semua dibaca</Badge>
            )}
          </div>
        </Card>

        {/* Total Visitors */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-sky-400 uppercase">
              Pengunjung Portofolio
            </span>
            <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <p className="text-3xl font-extrabold text-slate-900 dark:text-sky-50">
              {stats.totalVisitors}
            </p>
            <Badge variant="emerald" icon={<TrendingUp className="w-3 h-3" />}>
              +{stats.weeklyGrowth}% minggu ini
            </Badge>
          </div>
        </Card>

        {/* Quick Action Button Card */}
        <Card className="p-5 bg-gradient-to-br from-sky-500 to-blue-600 text-white flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-sky-100">Quick Operations</span>
            <h4 className="text-base font-bold mt-1">Aksi Cepat Admin</h4>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Button
              variant="glass"
              size="sm"
              icon={<Plus className="w-4 h-4 text-sky-600" />}
              onClick={onOpenAddProjectModal}
              className="bg-white text-slate-900 text-xs"
            >
              Proyek Baru
            </Button>
            <Button
              variant="glass"
              size="sm"
              icon={<Mail className="w-4 h-4" />}
              onClick={() => onNavigateTab('inbox')}
              className="text-white text-xs border-white/30"
            >
              Inbox
            </Button>
          </div>
        </Card>
      </div>

      {/* 3D Interactive Admin Sections: Analytics & Media Manager */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card
          className="p-5 bg-[#09090b] border border-yellow-500/30 hover:border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.1)] hover:shadow-[0_0_30px_rgba(250,204,21,0.25)] transition-all cursor-pointer group flex items-center justify-between"
          onClick={() => onNavigateTab('analytics')}
        >
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-wider">
              3D Interactive Module
            </span>
            <h3 className="text-lg font-black text-white group-hover:text-yellow-300 transition-colors">
              Analytics Center
            </h3>
            <p className="text-xs text-yellow-200/70 max-w-xs">
              Analisis traffic pengunjung, negara pengakses, dan impresi halaman dalam tampilan 3D.
            </p>
          </div>
          <Analytics3DIcon size={90} />
        </Card>

        <Card
          className="p-5 bg-[#09090b] border border-yellow-500/30 hover:border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.1)] hover:shadow-[0_0_30px_rgba(250,204,21,0.25)] transition-all cursor-pointer group flex items-center justify-between"
          onClick={() => onNavigateTab('media')}
        >
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-wider">
              Black & Yellow Vault
            </span>
            <h3 className="text-lg font-black text-white group-hover:text-yellow-300 transition-colors">
              Media Manager
            </h3>
            <p className="text-xs text-yellow-200/70 max-w-xs">
              Kelola aset foto, berkas proyek, dan screenshot CDN dalam skema warna Black & Yellow.
            </p>
          </div>
          <Media3DIcon size={90} />
        </Card>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Traffic Chart */}
        <div className="lg:col-span-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100">
                  Trend Traffic Pengunjung (7 Hari Terakhir)
                </h3>
                <p className="text-xs text-slate-500 dark:text-sky-400">
                  Data estimasi kunjungan publik dan impresi halaman
                </p>
              </div>
              <Badge variant="sky">Mingguan</Badge>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.visitorTrends}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#38bdf8',
                      borderRadius: '12px',
                      color: '#f0f9ff',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#06b6d4"
                    fillOpacity={1}
                    fill="url(#colorViews)"
                    name="Page Views"
                  />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#0284c7"
                    fillOpacity={1}
                    fill="url(#colorVisitors)"
                    name="Unique Visitors"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Category Distribution */}
        <div className="lg:col-span-4">
          <Card className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100 mb-1">
                Kategori Proyek
              </h3>
              <p className="text-xs text-slate-500 dark:text-sky-400 mb-6">
                Distribusi bidang proyek portofolio
              </p>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.categoryDistribution} layout="vertical">
                    <XAxis type="number" stroke="#94a3b8" fontSize={10} hide />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={90} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#38bdf8',
                        borderRadius: '8px',
                        color: '#f0f9ff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                      {stats.categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-4 border-t border-sky-100 dark:border-sky-900/40 text-xs text-slate-500 dark:text-sky-400">
              Total {stats.totalProjects} proyek dipublikasikan di portofolio.
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Activity Log */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-sky-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-sky-100">
              Aktivitas Sistem Terakhir
            </h3>
          </div>
          <Badge variant="glass">Realtime Monitor</Badge>
        </div>

        <div className="space-y-4">
          {stats.recentActivities.map((act) => (
            <div
              key={act.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-sky-50/60 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-sky-500" />
                <span className="font-semibold text-slate-800 dark:text-sky-200">{act.title}</span>
              </div>
              <span className="text-slate-400 dark:text-sky-400">
                {new Date(act.timestamp).toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
