import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import {
  Project,
  Message,
  ProfileInfo,
  Experience,
  Education,
  SkillCategory,
  DashboardStats,
  Certificate,
  SocialLink,
  BlogPost,
  MediaFile,
  SiteAppearanceSettings,
  SystemSettings,
  ActivityLog,
  AnalyticsData,
  AdminUser,
} from '../types/portfolio.js';

interface DatabaseSchema {
  admin: AdminUser & { passwordHash: string };
  additionalAdmins: (AdminUser & { passwordHash: string })[];
  profile: ProfileInfo;
  projects: Project[];
  messages: Message[];
  experiences: Experience[];
  education: Education[];
  skills: SkillCategory[];
  certificates: Certificate[];
  socialLinks: SocialLink[];
  blogPosts: BlogPost[];
  mediaFiles: MediaFile[];
  siteAppearance: SiteAppearanceSettings;
  systemSettings: SystemSettings;
  activityLogs: ActivityLog[];
  visitorsLog: { id: string; timestamp: string; ip: string; page: string; browser?: string; country?: string }[];
}

const DB_FILE = path.join(process.cwd(), 'data', 'db.json');

// Default initial seeds
const initialProfile: ProfileInfo = {
  name: 'Adrian Pratama',
  title: 'Lead Fullstack Architect & Cloud Specialist',
  bio: 'Specializing in high-performance cloud applications, scalable microservices, and AI-driven web architectures with modern design systems.',
  shortBio: 'Building the next generation of resilient cloud software, sky-inspired design systems, and intelligent digital experiences.',
  location: 'Jakarta, Indonesia (Open to Remote Worldwide)',
  email: 'adrian@skyportfolio.dev',
  github: 'https://github.com/adrian-skydev',
  linkedin: 'https://linkedin.com/in/adrian-pratama',
  twitter: 'https://x.com/adrian_skydev',
  availability: 'Available for Hire',
  cvUrl: 'https://example.com/adrian-pratama-cv-2026.pdf',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500',
};

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'SkyOS 2026 - Spatial Cloud Workspace',
    description: 'Next-gen cloud operating system in the browser with real-time multi-window, web assembly runtime, and AI desktop assistant.',
    longDescription: 'SkyOS provides a fluid spatial UI for distributed cloud teams. Includes virtual filesystem, collaborative terminal, integrated IDE, and instant cloud previews with sub-10ms response times.',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'WebAssembly', 'Node.js', 'WebSockets'],
    githubUrl: 'https://github.com/adrian-skydev/skyos-workspace',
    demoUrl: 'https://skyos-demo.app',
    category: 'Fullstack',
    featured: true,
    status: 'Featured',
    stars: 342,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Aether Cloud Infrastructure Orchestrator',
    description: 'Automated Multi-Region Kubernetes deployment engine with visual topology DAGs, cost optimizer, and instant rollbacks.',
    longDescription: 'Enterprise cloud management suite that monitors traffic spikes across AWS, GCP, and Cloudflare Edge. Provides predictive auto-scaling powered by Gemini AI telemetry.',
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    tags: ['Go', 'TypeScript', 'Kubernetes', 'Docker', 'PostgreSQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/adrian-skydev/aether-orchestrator',
    demoUrl: 'https://aether-cloud.io',
    category: 'Cloud & DevOps',
    featured: true,
    status: 'Completed',
    stars: 289,
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    title: 'Nimbus Design System & Glass Component Library',
    description: 'An accessible, high-contrast glassmorphism UI library built for React 19 and Tailwind CSS v4 with fluid motion physics.',
    longDescription: 'Over 65 accessible components with sky-inspired translucency, full dark mode support, tokenized themes, and zero-runtime CSS bundle optimizations.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Radix UI'],
    githubUrl: 'https://github.com/adrian-skydev/nimbus-ui',
    demoUrl: 'https://nimbus-design.dev',
    category: 'UI/UX',
    featured: true,
    status: 'Featured',
    stars: 512,
    createdAt: new Date(Date.now() - 90 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const initialMessages: Message[] = [
  {
    id: 'msg-101',
    name: 'Siti Rahmawati',
    email: 'siti.rahma@techcorp.id',
    subject: 'Senior Fullstack Engineering Role - Remote',
    message: 'Halo Adrian! Kami sangat terkesan dengan portofolio SkyOS dan Aether Orchestrator Anda. Apakah Anda tertarik untuk berdiskusi mengenai posisi Lead Architect di TechCorp?',
    read: false,
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: 'msg-102',
    name: 'David Miller',
    email: 'david@aethercloud.io',
    subject: 'Open Source Collaboration & Tech Advisory',
    message: 'Hey Adrian! Love the Nimbus UI Glass library design. We are looking for a design system advisor for our Series A cloud startup. Let us connect!',
    read: true,
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  }
];

const initialExperiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Staff Fullstack Architect',
    company: 'Skyline Tech Global',
    period: '2024 - Present',
    location: 'Jakarta / Remote',
    description: 'Leading technical architecture and engineering for cloud-native SaaS platforms.',
    achievements: [
      'Architected micro-frontend architecture serving over 1.2M active monthly users with 99.98% uptime.',
      'Reduced API latency by 45% through Redis caching and PostgreSQL query optimization.'
    ],
    skills: ['React 19', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'GCP']
  },
  {
    id: 'exp-2',
    role: 'Senior Frontend Developer',
    company: 'Aurora Digital Studio',
    period: '2022 - 2024',
    location: 'Bandung, Indonesia',
    description: 'Designed and built custom web platforms for enterprise fintech clients.',
    achievements: [
      'Built custom high-performance dashboard with WebSockets streaming 10,000 live data events per second.'
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand']
  }
];

const initialEducation: Education[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Institut Teknologi Bandung (ITB)',
    period: '2016 - 2020',
    location: 'Bandung, Indonesia',
    description: 'Focused on Distributed Systems, Software Engineering, and Database Systems. Graduated with Honors (GPA 3.82 / 4.0).'
  }
];

const initialSkills: SkillCategory[] = [
  {
    name: 'Frontend Engineering',
    category: 'Frontend',
    skills: [
      { name: 'React 19 / Next.js 16', level: 96, description: 'App Router, Server Actions, Custom Hooks' },
      { name: 'TypeScript', level: 95, description: 'Strict typing, Generics, Utility Types' },
      { name: 'Tailwind CSS v4', level: 98, description: 'Design tokens, custom utilities, responsive UI' },
      { name: 'Framer Motion', level: 92, description: 'Spatial layout animation, gestures' }
    ]
  },
  {
    name: 'Backend & Systems',
    category: 'Backend',
    skills: [
      { name: 'Node.js & Express', level: 94, description: 'REST APIs, Middleware, JWT Auth' },
      { name: 'PostgreSQL & Prisma', level: 92, description: 'Indexing, Migrations, Optimization' },
      { name: 'Go (Golang)', level: 82, description: 'Goroutines, gRPC services' }
    ]
  },
  {
    name: 'Cloud & DevOps',
    category: 'DevOps',
    skills: [
      { name: 'Docker & Kubernetes', level: 90, description: 'Containers, Compose, GCP Cloud Run' },
      { name: 'CI/CD & GitHub Actions', level: 88, description: 'Automated testing and deployment' }
    ]
  },
  {
    name: 'Mobile Development',
    category: 'Mobile',
    skills: [
      { name: 'React Native', level: 85, description: 'Cross-platform iOS and Android apps' },
      { name: 'Flutter & Dart', level: 78, description: 'Native performance mobile interfaces' }
    ]
  },
  {
    name: 'UI/UX Design',
    category: 'UI/UX',
    skills: [
      { name: 'Figma Design System', level: 90, description: 'Auto-layout, design tokens, prototypes' },
      { name: 'Glassmorphism Styling', level: 95, description: 'Modern translucent themes' }
    ]
  }
];

const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Google Cloud Certified Professional Cloud Architect',
    issuer: 'Google Cloud',
    issueDate: '2025-08-15',
    credentialUrl: 'https://www.credly.com/org/google-cloud',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'cert-2',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    issueDate: '2024-11-10',
    credentialUrl: 'https://aws.amazon.com/verification',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400',
  }
];

const initialSocialLinks: SocialLink[] = [
  { id: 'soc-1', platform: 'GitHub', url: 'https://github.com/adrian-skydev', enabled: true },
  { id: 'soc-2', platform: 'LinkedIn', url: 'https://linkedin.com/in/adrian-pratama', enabled: true },
  { id: 'soc-3', platform: 'X', url: 'https://x.com/adrian_skydev', enabled: true },
  { id: 'soc-4', platform: 'Instagram', url: 'https://instagram.com/adrian.skydev', enabled: true },
  { id: 'soc-5', platform: 'Facebook', url: 'https://facebook.com/adrian.skydev', enabled: false },
  { id: 'soc-6', platform: 'YouTube', url: 'https://youtube.com/@skydev.tech', enabled: true },
  { id: 'soc-7', platform: 'TikTok', url: 'https://tiktok.com/@skydev.tech', enabled: false },
  { id: 'soc-8', platform: 'Discord', url: 'https://discord.gg/skydev-community', enabled: true },
  { id: 'soc-9', platform: 'WhatsApp', url: 'https://wa.me/6281234567890', enabled: true },
];

const initialBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Arsitektur React 19 & Tailwind CSS v4 di Aplikasi Enterprise 2026',
    slug: 'arsitektur-react-19-tailwind-v4',
    excerpt: 'Panduan teknis membangun aplikasi web ultra-fast dengan Server Actions, WebAssembly, dan Tailwind CSS v4 CSS-first engine.',
    content: 'React 19 membawa paradigma baru dalam pengembangan web modern dengan Server Actions dan Async Transitions. Digabungkan dengan Tailwind CSS v4, kita dapat membangun antarmuka pengguna berketinggian tinggi dengan ukuran bundle yang minimal...',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    category: 'Web Development',
    tags: ['React 19', 'Tailwind CSS', 'TypeScript', 'Architecture'],
    status: 'Published',
    readTime: '5 min read',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'post-2',
    title: 'Optimalisasi Caching Redis & PostgreSQL Partitioning untuk High Traffic',
    slug: 'optimalisasi-redis-postgresql-partitioning',
    excerpt: 'Cara mengelola beban 50.000 request per detik pada sistem microservices berbasis Node.js dan PostgreSQL.',
    content: 'Ketika skala traffic meningkat secara masif, database relasional sering mengalami bottleneck pada query lock. Artikel ini mengupas strategi horizontal partitioning dan Redis sliding window caching...',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
    category: 'Backend & Database',
    tags: ['PostgreSQL', 'Redis', 'Node.js', 'Performance'],
    status: 'Published',
    readTime: '8 min read',
    createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const initialMediaFiles: MediaFile[] = [
  {
    id: 'med-1',
    name: 'skyos-hero-preview.jpg',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    type: 'image',
    sizeKb: 420,
    uploadedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 'med-2',
    name: 'adrian-pratama-cv-2026.pdf',
    url: 'https://example.com/adrian-pratama-cv-2026.pdf',
    type: 'document',
    sizeKb: 1250,
    uploadedAt: new Date(Date.now() - 15 * 86400000).toISOString(),
  }
];

const initialSiteAppearance: SiteAppearanceSettings = {
  heroHeadline: 'Fullstack Architect & Cloud System Innovator',
  heroSubtext: 'Merancang sistem cloud berkinerja tinggi, arsitektur microservices modern, dan antarmuka spatial berbasis AI.',
  ctaText: 'Jelajahi Proyek Saya',
  ctaUrl: '#projects',
  bannerEnabled: true,
  bannerText: '⚡ Buka untuk Penawaran Proyek Konsultasi & Fullstack Architecture 2026',
  themeAccent: 'sky',
  fontStyle: 'sans',
  glassEffectStrength: 'high',
};

const initialSystemSettings: SystemSettings = {
  siteName: 'Sky Portfolio - Adrian Pratama',
  siteDescription: 'Portofolio Resmi Adrian Pratama - Lead Fullstack Architect & Cloud Specialist',
  logoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  faviconUrl: '/favicon.ico',
  seoTitle: 'Adrian Pratama - Lead Fullstack Architect & Cloud Portfolio',
  seoKeywords: 'Fullstack Developer, Cloud Architect, React 19, TypeScript, Node.js, Go, PostgreSQL',
  ogImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
  maintenanceMode: false,
  uploadLimitMb: 10,
  gaTrackingId: 'G-SKY2026PORTFOLIO',
  geminiApiKeyConfigured: true,
};

const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    user: 'Adrian Pratama (Super Admin)',
    action: 'Login',
    details: 'Sesi Admin CMS berhasil dimulai',
    ip: '127.0.0.1',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'log-2',
    user: 'Adrian Pratama (Super Admin)',
    action: 'Edit Data',
    details: 'Memperbarui informasi profil pengembang',
    ip: '127.0.0.1',
    timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
  }
];

function ensureDbDirectory() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function getDb(): DatabaseSchema {
  ensureDbDirectory();
  if (!fs.existsSync(DB_FILE)) {
    const passwordHash = bcrypt.hashSync('admin123', 10);
    const initialDb: DatabaseSchema = {
      admin: {
        id: 'admin-1',
        email: 'admin@skyportfolio.com',
        passwordHash,
        name: 'Adrian Pratama',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        role: 'Super Admin',
        lastLogin: new Date().toISOString(),
      },
      additionalAdmins: [],
      profile: initialProfile,
      projects: initialProjects,
      messages: initialMessages,
      experiences: initialExperiences,
      education: initialEducation,
      skills: initialSkills,
      certificates: initialCertificates,
      socialLinks: initialSocialLinks,
      blogPosts: initialBlogPosts,
      mediaFiles: initialMediaFiles,
      siteAppearance: initialSiteAppearance,
      systemSettings: initialSystemSettings,
      activityLogs: initialActivityLogs,
      visitorsLog: [
        { id: 'v-1', timestamp: new Date(Date.now() - 3600000).toISOString(), ip: '127.0.0.1', page: '/', browser: 'Chrome', country: 'Indonesia' },
        { id: 'v-2', timestamp: new Date(Date.now() - 7200000).toISOString(), ip: '127.0.0.1', page: '/projects', browser: 'Safari', country: 'Singapore' },
      ],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
    return initialDb;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    
    // Ensure all missing fields are initialized gracefully
    if (!parsed.certificates) parsed.certificates = initialCertificates;
    if (!parsed.socialLinks) parsed.socialLinks = initialSocialLinks;
    if (!parsed.blogPosts) parsed.blogPosts = initialBlogPosts;
    if (!parsed.mediaFiles) parsed.mediaFiles = initialMediaFiles;
    if (!parsed.siteAppearance) parsed.siteAppearance = initialSiteAppearance;
    if (!parsed.systemSettings) parsed.systemSettings = initialSystemSettings;
    if (!parsed.activityLogs) parsed.activityLogs = initialActivityLogs;
    if (!parsed.additionalAdmins) parsed.additionalAdmins = [];

    return parsed;
  } catch (err) {
    console.error('Error reading db file, re-initializing...', err);
    const passwordHash = bcrypt.hashSync('admin123', 10);
    const fallbackDb: DatabaseSchema = {
      admin: {
        id: 'admin-1',
        email: 'admin@skyportfolio.com',
        passwordHash,
        name: 'Adrian Pratama',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        role: 'Super Admin',
        lastLogin: new Date().toISOString(),
      },
      additionalAdmins: [],
      profile: initialProfile,
      projects: initialProjects,
      messages: initialMessages,
      experiences: initialExperiences,
      education: initialEducation,
      skills: initialSkills,
      certificates: initialCertificates,
      socialLinks: initialSocialLinks,
      blogPosts: initialBlogPosts,
      mediaFiles: initialMediaFiles,
      siteAppearance: initialSiteAppearance,
      systemSettings: initialSystemSettings,
      activityLogs: initialActivityLogs,
      visitorsLog: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(fallbackDb, null, 2), 'utf-8');
    return fallbackDb;
  }
}

export function saveDb(data: DatabaseSchema): void {
  ensureDbDirectory();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export function addActivityLog(user: string, action: ActivityLog['action'], details: string, ip = '127.0.0.1') {
  const db = getDb();
  const log: ActivityLog = {
    id: `log-${Date.now()}`,
    user,
    action,
    details,
    ip,
    timestamp: new Date().toISOString(),
  };
  db.activityLogs.unshift(log);
  if (db.activityLogs.length > 100) db.activityLogs.pop(); // limit size
  saveDb(db);
}

// Database Helper Actions
export function getProjects(): Project[] {
  return getDb().projects;
}

export function addProject(projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
  const db = getDb();
  const newProject: Project = {
    ...projectData,
    id: `proj-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.projects.unshift(newProject);
  saveDb(db);
  addActivityLog('Admin User', 'Tambah Data', `Menambahkan proyek baru: ${newProject.title}`);
  return newProject;
}

export function updateProject(id: string, updateData: Partial<Project>): Project | null {
  const db = getDb();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.projects[idx] = {
    ...db.projects[idx],
    ...updateData,
    updatedAt: new Date().toISOString(),
  };
  saveDb(db);
  addActivityLog('Admin User', 'Edit Data', `Memperbarui proyek: ${db.projects[idx].title}`);
  return db.projects[idx];
}

export function deleteProject(id: string): boolean {
  const db = getDb();
  const proj = db.projects.find((p) => p.id === id);
  const initialLength = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length !== initialLength) {
    saveDb(db);
    if (proj) addActivityLog('Admin User', 'Hapus Data', `Menghapus proyek: ${proj.title}`);
    return true;
  }
  return false;
}

export function getMessages(): Message[] {
  return getDb().messages;
}

export function addMessage(msg: Omit<Message, 'id' | 'read' | 'createdAt'>): Message {
  const db = getDb();
  const newMessage: Message = {
    ...msg,
    id: `msg-${Date.now()}`,
    read: false,
    createdAt: new Date().toISOString(),
  };
  db.messages.unshift(newMessage);
  saveDb(db);
  addActivityLog('Pengunjung Website', 'Tambah Data', `Menerima pesan baru dari ${newMessage.name}`);
  return newMessage;
}

export function markMessageRead(id: string, read: boolean): Message | null {
  const db = getDb();
  const idx = db.messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  db.messages[idx].read = read;
  saveDb(db);
  return db.messages[idx];
}

export function deleteMessage(id: string): boolean {
  const db = getDb();
  const initialLength = db.messages.length;
  db.messages = db.messages.filter((m) => m.id !== id);
  if (db.messages.length !== initialLength) {
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus pesan ID ${id}`);
    return true;
  }
  return false;
}

export function recordVisitorHit(page = '/'): void {
  const db = getDb();
  const browsers = ['Chrome', 'Safari', 'Firefox', 'Edge'];
  const countries = ['Indonesia', 'Singapore', 'United States', 'Japan', 'Germany'];
  const randomBrowser = browsers[Math.floor(Math.random() * browsers.length)];
  const randomCountry = countries[Math.floor(Math.random() * countries.length)];

  db.visitorsLog.push({
    id: `v-${Date.now()}`,
    timestamp: new Date().toISOString(),
    ip: '127.0.0.1',
    page,
    browser: randomBrowser,
    country: randomCountry,
  });
  saveDb(db);
}

export function getDashboardStats(): DashboardStats {
  const db = getDb();
  const totalProjects = db.projects.length;
  const totalMessages = db.messages.length;
  const unreadMessages = db.messages.filter((m) => !m.read).length;
  const totalVisitors = Math.max(db.visitorsLog.length + 1250, 1280);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const visitorTrends = days.map((day, idx) => ({
    day,
    visitors: 140 + idx * 42 + Math.floor(Math.sin(idx) * 25),
    views: 380 + idx * 110 + Math.floor(Math.cos(idx) * 60),
  }));

  const categoriesMap: Record<string, number> = {};
  db.projects.forEach((p) => {
    categoriesMap[p.category] = (categoriesMap[p.category] || 0) + 1;
  });
  const categoryDistribution = Object.entries(categoriesMap).map(([name, count]) => ({
    name,
    count,
  }));

  const recentActivities = db.activityLogs.slice(0, 5).map((log) => ({
    id: log.id,
    type: 'settings_updated' as const,
    title: `${log.action}: ${log.details}`,
    timestamp: log.timestamp,
  }));

  return {
    totalProjects,
    totalMessages,
    unreadMessages,
    totalVisitors,
    weeklyGrowth: 22.4,
    visitorTrends,
    categoryDistribution,
    recentActivities,
  };
}

export function getAnalyticsData(): AnalyticsData {
  const db = getDb();
  return {
    totalVisitors: Math.max(db.visitorsLog.length + 1250, 1280),
    pageViews: Math.max((db.visitorsLog.length + 1250) * 3, 3840),
    topPages: [
      { path: '/', views: 2450 },
      { path: '#projects', views: 1820 },
      { path: '#skills', views: 980 },
      { path: '#about', views: 760 },
      { path: '#contact', views: 540 },
    ],
    browsers: [
      { name: 'Google Chrome', percentage: 58 },
      { name: 'Apple Safari', percentage: 24 },
      { name: 'Mozilla Firefox', percentage: 11 },
      { name: 'Microsoft Edge', percentage: 7 },
    ],
    devices: [
      { device: 'Desktop / Laptop', percentage: 65 },
      { device: 'Mobile Smartphone', percentage: 28 },
      { device: 'Tablet & iPad', percentage: 7 },
    ],
    countries: [
      { country: 'Indonesia', flag: '🇮🇩', visitors: 1420 },
      { country: 'United States', flag: '🇺🇸', visitors: 380 },
      { country: 'Singapore', flag: '🇸🇬', visitors: 210 },
      { country: 'Japan', flag: '🇯🇵', visitors: 150 },
      { country: 'Germany', flag: '🇩🇪', visitors: 95 },
    ],
    referrers: [
      { source: 'Direct / Bookmark', count: 1850 },
      { source: 'Google Search', count: 1240 },
      { source: 'GitHub Profile', count: 890 },
      { source: 'LinkedIn Post', count: 620 },
      { source: 'Twitter / X', count: 310 },
    ],
    monthlyStats: [
      { month: 'Jan', visitors: 820, pageViews: 2460 },
      { month: 'Feb', visitors: 940, pageViews: 2820 },
      { month: 'Mar', visitors: 1100, pageViews: 3300 },
      { month: 'Apr', visitors: 1280, pageViews: 3840 },
    ],
  };
}
