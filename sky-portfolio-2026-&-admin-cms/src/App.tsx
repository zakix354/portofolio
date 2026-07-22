import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext.js';
import { AuthProvider, useAuth } from './context/AuthContext.js';
import { ToastProvider } from './components/ui/Toast.js';
import { AuroraBackground } from './components/public/AuroraBackground.js';
import { HomePage } from './pages/HomePage.js';
import { AdminLoginPage } from './pages/AdminLoginPage.js';
import { AdminLayout } from './components/admin/AdminLayout.js';
import { ProfileInfo, Project, Message, SkillCategory, Experience, Education, DashboardStats } from './types/portfolio.js';

function AppContent() {
  const [route, setRoute] = useState<'public' | 'admin-login' | 'admin-cms'>('public');
  const { isAuthenticated, token, isLoading: authLoading } = useAuth();

  const [profile, setProfile] = useState<ProfileInfo | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  // Sync route with window location path
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/admin/login')) {
      setRoute('admin-login');
    } else if (path.startsWith('/admin')) {
      setRoute('admin-cms');
    } else {
      setRoute('public');
    }

    const handlePopState = () => {
      const p = window.location.pathname;
      if (p.startsWith('/admin/login')) setRoute('admin-login');
      else if (p.startsWith('/admin')) setRoute('admin-cms');
      else setRoute('public');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (newRoute: 'public' | 'admin-login' | 'admin-cms') => {
    setRoute(newRoute);
    let path = '/';
    if (newRoute === 'admin-login') path = '/admin/login';
    if (newRoute === 'admin-cms') path = '/admin';
    window.history.pushState({}, '', path);
  };

  const fetchPublicData = async () => {
    try {
      const [infoRes, projRes] = await Promise.all([
        fetch('/api/portfolio-info'),
        fetch('/api/projects'),
      ]);

      if (infoRes.ok) {
        const info = await infoRes.json();
        setProfile(info.profile);
        setSkills(info.skills);
        setExperiences(info.experiences);
        setEducation(info.education);
      }

      if (projRes.ok) {
        const proj = await projRes.json();
        setProjects(proj);
      }
    } catch (err) {
      console.error('Error fetching public portfolio data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const fetchAdminData = async () => {
    if (!token) return;
    try {
      const [msgRes, statsRes] = await Promise.all([
        fetch('/api/messages', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/stats', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      if (msgRes.ok) {
        const msgs = await msgRes.json();
        setMessages(msgs);
      }

      if (statsRes.ok) {
        const st = await statsRes.json();
        setStats(st);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    }
  };

  const refreshAll = () => {
    fetchPublicData();
    if (token) fetchAdminData();
  };

  useEffect(() => {
    fetchPublicData();
  }, []);

  useEffect(() => {
    if (token) {
      fetchAdminData();
    }
  }, [token]);

  if (authLoading || dataLoading || !profile) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
        <AuroraBackground />
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center animate-spin shadow-xl shadow-sky-500/30 z-10">
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
        </div>
        <p className="text-sm font-semibold text-sky-200 z-10">Memuat Sky Portfolio 2026...</p>
      </div>
    );
  }

  return (
    <>
      <AuroraBackground />

      {route === 'public' && (
        <HomePage
          onNavigateAdmin={() => {
            if (isAuthenticated) {
              navigate('admin-cms');
            } else {
              navigate('admin-login');
            }
          }}
          profile={profile}
          projects={projects}
          skills={skills}
          experiences={experiences}
          education={education}
        />
      )}

      {route === 'admin-login' && (
        <AdminLoginPage
          onLoginSuccess={() => navigate('admin-cms')}
          onExit={() => navigate('public')}
        />
      )}

      {route === 'admin-cms' && (
        isAuthenticated ? (
          <AdminLayout
            onExitAdmin={() => navigate('public')}
            profile={profile}
            projects={projects}
            messages={messages}
            stats={stats}
            onRefreshData={refreshAll}
          />
        ) : (
          <AdminLoginPage
            onLoginSuccess={() => navigate('admin-cms')}
            onExit={() => navigate('public')}
          />
        )
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
