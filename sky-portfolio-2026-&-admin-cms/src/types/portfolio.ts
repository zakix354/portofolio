export type ProjectCategory = 'Fullstack' | 'Backend' | 'Frontend' | 'Cloud & DevOps' | 'AI & ML' | 'UI/UX';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Featured' | 'Draft' | 'Archived';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  thumbnail: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  category: ProjectCategory;
  featured: boolean;
  status: ProjectStatus;
  stars?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SkillCategory {
  id?: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'UI/UX' | 'Mobile' | 'Cloud';
  skills: {
    id?: string;
    name: string;
    level: number; // 1-100
    icon?: string;
    description?: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
  imageUrl: string;
}

export interface SocialLink {
  id: string;
  platform: 'GitHub' | 'LinkedIn' | 'Instagram' | 'Facebook' | 'X' | 'YouTube' | 'TikTok' | 'Discord' | 'WhatsApp';
  url: string;
  enabled: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  status: 'Published' | 'Draft';
  readTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'document' | 'other';
  sizeKb: number;
  uploadedAt: string;
}

export interface ProfileInfo {
  name: string;
  title: string;
  bio: string;
  shortBio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  availability: 'Available for Hire' | 'Open to Consulting' | 'Busy';
  cvUrl: string;
  avatarUrl: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: 'Super Admin' | 'Content Editor';
  lastLogin?: string;
}

export interface SiteAppearanceSettings {
  heroHeadline: string;
  heroSubtext: string;
  ctaText: string;
  ctaUrl: string;
  bannerEnabled: boolean;
  bannerText: string;
  themeAccent: 'sky' | 'emerald' | 'violet' | 'amber';
  fontStyle: 'sans' | 'serif' | 'mono';
  glassEffectStrength: 'subtle' | 'medium' | 'high';
}

export interface SystemSettings {
  siteName: string;
  siteDescription: string;
  logoUrl: string;
  faviconUrl: string;
  seoTitle: string;
  seoKeywords: string;
  ogImage: string;
  maintenanceMode: boolean;
  uploadLimitMb: number;
  gaTrackingId: string;
  geminiApiKeyConfigured: boolean;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: 'Login' | 'Logout' | 'Tambah Data' | 'Edit Data' | 'Hapus Data' | 'Upload Media' | 'Perubahan Pengaturan';
  details: string;
  ip: string;
  timestamp: string;
}

export interface AnalyticsData {
  totalVisitors: number;
  pageViews: number;
  topPages: { path: string; views: number }[];
  browsers: { name: string; percentage: number }[];
  devices: { device: string; percentage: number }[];
  countries: { country: string; flag: string; visitors: number }[];
  referrers: { source: string; count: number }[];
  monthlyStats: { month: string; visitors: number; pageViews: number }[];
}

export interface DashboardStats {
  totalProjects: number;
  totalMessages: number;
  unreadMessages: number;
  totalVisitors: number;
  weeklyGrowth: number;
  visitorTrends: { day: string; visitors: number; views: number }[];
  categoryDistribution: { name: string; count: number }[];
  recentActivities: {
    id: string;
    type: 'project_added' | 'message_received' | 'login' | 'settings_updated';
    title: string;
    timestamp: string;
  }[];
}
