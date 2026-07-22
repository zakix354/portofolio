import React, { useState } from 'react';
import { AdminSidebar, AdminTab } from './AdminSidebar.js';
import { AdminHeader } from './AdminHeader.js';
import { DashboardOverview } from './DashboardOverview.js';
import { ProjectsManager } from './ProjectsManager.js';
import { InboxManager } from './InboxManager.js';
import { SettingsManager } from './SettingsManager.js';
import { MediaManager } from './MediaManager.js';
import { SkillsManager } from './SkillsManager.js';
import { ExperienceManager } from './ExperienceManager.js';
import { EducationManager } from './EducationManager.js';
import { CertificatesManager } from './CertificatesManager.js';
import { SocialsManager } from './SocialsManager.js';
import { BlogManager } from './BlogManager.js';
import { AnalyticsManager } from './AnalyticsManager.js';
import { SiteAppearanceManager } from './SiteAppearanceManager.js';
import { ActivityLogManager } from './ActivityLogManager.js';
import { SecurityAndBackupManager } from './SecurityAndBackupManager.js';
import { ProjectFormModal } from './ProjectFormModal.js';
import { Project, Message, ProfileInfo, DashboardStats } from '../../types/portfolio.js';
import { useAuth } from '../../context/AuthContext.js';
import { useToast } from '../ui/Toast.js';

interface AdminLayoutProps {
  onExitAdmin: () => void;
  profile: ProfileInfo;
  projects: Project[];
  messages: Message[];
  stats: DashboardStats | null;
  onRefreshData: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  onExitAdmin,
  profile,
  projects,
  messages,
  stats,
  onRefreshData,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const { token } = useAuth();
  const { showToast } = useToast();

  const unreadCount = messages.filter((m) => !m.read).length;

  const handleCreateProject = async (projectData: Partial<Project>) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(projectData),
      });

      if (res.ok) {
        showToast('Proyek baru berhasil ditambahkan!', 'success');
        setIsAddProjectModalOpen(false);
        onRefreshData();
      } else {
        const err = await res.json();
        showToast(err.error || 'Gagal membuat proyek.', 'error');
      }
    } catch (e) {
      showToast('Gagal terhubung ke server.', 'error');
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Overview Dashboard & Aktivitas';
      case 'projects':
        return 'Kelola Proyek Portofolio (CRUD)';
      case 'inbox':
        return 'Inbox Pesan & Kontak';
      case 'media':
        return 'Media Manager & Assets';
      case 'profile':
        return 'Informasi Profil Pengembang';
      case 'skills':
        return 'Manajemen Skills & Tech Stack';
      case 'experience':
        return 'Pengalaman Kerja & Timeline';
      case 'education':
        return 'Riwayat Pendidikan';
      case 'certificates':
        return 'Sertifikat & Kredensial';
      case 'socials':
        return 'Media Sosial & Link';
      case 'blog':
        return 'Blog & Artikel Teknis';
      case 'analytics':
        return 'Analitik & Visitor Metrics';
      case 'site_appearance':
        return 'Tampilan Website & Tema';
      case 'activity_logs':
        return 'Log Aktivitas System Audit';
      case 'security_backup':
        return 'Keamanan, Backup & SEO';
      default:
        return 'SkyAdmin Control Panel';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A1120] flex text-slate-900 dark:text-sky-50 transition-colors">
      {/* Admin Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadCount={unreadCount}
        onExitAdmin={onExitAdmin}
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title={getTitle()}
          totalVisitors={stats?.totalVisitors || 1280}
        />

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto pb-16">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              stats={stats}
              onNavigateTab={setActiveTab}
              onOpenAddProjectModal={() => setIsAddProjectModalOpen(true)}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsManager
              projects={projects}
              onRefresh={onRefreshData}
              token={token}
            />
          )}

          {activeTab === 'inbox' && (
            <InboxManager
              messages={messages}
              onRefresh={onRefreshData}
              token={token}
            />
          )}

          {activeTab === 'media' && <MediaManager onShowToast={showToast} />}

          {activeTab === 'profile' && (
            <SettingsManager
              profile={profile}
              onRefreshProfile={onRefreshData}
              token={token}
            />
          )}

          {activeTab === 'skills' && <SkillsManager onShowToast={showToast} />}

          {activeTab === 'experience' && <ExperienceManager onShowToast={showToast} />}

          {activeTab === 'education' && <EducationManager onShowToast={showToast} />}

          {activeTab === 'certificates' && <CertificatesManager onShowToast={showToast} />}

          {activeTab === 'socials' && <SocialsManager onShowToast={showToast} />}

          {activeTab === 'blog' && <BlogManager onShowToast={showToast} />}

          {activeTab === 'analytics' && <AnalyticsManager />}

          {activeTab === 'site_appearance' && <SiteAppearanceManager onShowToast={showToast} />}

          {activeTab === 'activity_logs' && <ActivityLogManager />}

          {activeTab === 'security_backup' && <SecurityAndBackupManager onShowToast={showToast} />}
        </main>
      </div>

      {/* Quick Add Project Modal */}
      <ProjectFormModal
        isOpen={isAddProjectModalOpen}
        onClose={() => setIsAddProjectModalOpen(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  );
};
