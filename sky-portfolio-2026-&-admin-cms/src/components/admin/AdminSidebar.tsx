import React from 'react';
import {
  LayoutDashboard,
  FolderGit2,
  Inbox,
  Image,
  User,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Share2,
  Newspaper,
  BarChart3,
  Palette,
  History,
  ShieldCheck,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.js';
import { playUiSound } from '../../utils/audio.js';

export type AdminTab =
  | 'dashboard'
  | 'projects'
  | 'inbox'
  | 'media'
  | 'profile'
  | 'skills'
  | 'experience'
  | 'education'
  | 'certificates'
  | 'socials'
  | 'blog'
  | 'analytics'
  | 'site_appearance'
  | 'activity_logs'
  | 'security_backup';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  unreadCount: number;
  onExitAdmin: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  unreadCount,
  onExitAdmin,
}) => {
  const { logout, user } = useAuth();

  const menuGroups = [
    {
      group: 'UTAMA & METRIK',
      items: [
        { id: 'dashboard' as AdminTab, label: 'Overview Dashboard', icon: LayoutDashboard },
        { id: 'analytics' as AdminTab, label: 'Analitik & Visitors', icon: BarChart3 },
        {
          id: 'inbox' as AdminTab,
          label: 'Inbox Pesan',
          icon: Inbox,
          badge: unreadCount > 0 ? unreadCount : undefined,
        },
      ],
    },
    {
      group: 'KONTEN & PORTOFOLIO',
      items: [
        { id: 'projects' as AdminTab, label: 'Semua Proyek (CRUD)', icon: FolderGit2 },
        { id: 'media' as AdminTab, label: 'Media Manager', icon: Image },
        { id: 'blog' as AdminTab, label: 'Blog & Artikel', icon: Newspaper },
        { id: 'certificates' as AdminTab, label: 'Sertifikat & Kredensial', icon: Award },
      ],
    },
    {
      group: 'PROFIL & REKAM JEJAK',
      items: [
        { id: 'profile' as AdminTab, label: 'Informasi Profil', icon: User },
        { id: 'skills' as AdminTab, label: 'Keahlian & Skills', icon: Code2 },
        { id: 'experience' as AdminTab, label: 'Pengalaman Kerja', icon: Briefcase },
        { id: 'education' as AdminTab, label: 'Riwayat Pendidikan', icon: GraduationCap },
        { id: 'socials' as AdminTab, label: 'Media Sosial', icon: Share2 },
      ],
    },
    {
      group: 'SISTEM & TAMPILAN',
      items: [
        { id: 'site_appearance' as AdminTab, label: 'Tampilan & Tema', icon: Palette },
        { id: 'activity_logs' as AdminTab, label: 'Log Aktivitas System', icon: History },
        { id: 'security_backup' as AdminTab, label: 'Keamanan & Backup', icon: ShieldCheck },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-white/90 dark:bg-[#030712]/95 backdrop-blur-2xl border-r border-sky-200 dark:border-cyan-500/25 flex flex-col justify-between p-3.5 h-screen sticky top-0 z-30 overflow-y-auto">
      <div className="space-y-5">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-400 via-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-sky-50 leading-none">
              SkyAdmin CMS
            </h3>
            <span className="text-[10px] font-bold text-cyan-400">
              Modern Portfolio 2026
            </span>
          </div>
        </div>

        {/* Navigation Menu by Groups */}
        <div className="space-y-4">
          {menuGroups.map((group) => (
            <div key={group.group} className="space-y-1">
              <span className="text-[9px] font-black tracking-wider text-slate-400 dark:text-cyan-400/80 px-3 uppercase">
                {group.group}
              </span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      playUiSound('click');
                      setActiveTab(item.id);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 border border-cyan-400/40'
                        : 'text-slate-600 dark:text-sky-200/80 hover:bg-cyan-500/10 hover:text-cyan-400'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                          isActive
                            ? 'bg-white text-black font-extrabold'
                            : 'bg-rose-500 text-white animate-pulse'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Actions & Admin Profile */}
      <div className="space-y-2.5 pt-3 mt-4 border-t border-sky-100 dark:border-cyan-500/20 shrink-0">
        <button
          onClick={() => {
            playUiSound('click');
            onExitAdmin();
          }}
          className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-sky-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ke Website Publik</span>
        </button>

        <div className="p-2.5 rounded-xl bg-sky-50/80 dark:bg-[#070d19] border border-sky-100 dark:border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
              alt={user?.name}
              className="w-7 h-7 rounded-lg object-cover border border-cyan-400 shrink-0"
            />
            <div className="truncate">
              <p className="text-[11px] font-bold text-slate-900 dark:text-sky-100 truncate">
                {user?.name || 'Adrian Pratama'}
              </p>
              <p className="text-[9px] text-slate-500 dark:text-cyan-400 truncate">
                {user?.role || 'Super Admin'}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playUiSound('click');
              logout();
            }}
            className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-100/50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
            title="Keluar (Logout)"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
