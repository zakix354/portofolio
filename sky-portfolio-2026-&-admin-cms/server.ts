import express from 'express';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  getDb,
  saveDb,
  getProjects,
  addProject,
  updateProject,
  deleteProject,
  getMessages,
  addMessage,
  markMessageRead,
  deleteMessage,
  getDashboardStats,
  recordVisitorHit,
  getAnalyticsData,
  addActivityLog,
} from './src/server/db.js';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'sky-portfolio-2026-super-secret-key-382910';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Middleware to verify JWT Admin token
  const authenticateAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized. Token required.' });
    }
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
      (req as any).user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ error: 'Invalid or expired token.' });
    }
  };

  // --- API ROUTES ---

  // Auth Login
  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const db = getDb();

    // Check primary admin or additional admins
    let matchedUser: any = null;
    if (email.toLowerCase() === db.admin.email.toLowerCase()) {
      matchedUser = db.admin;
    } else if (db.additionalAdmins) {
      matchedUser = db.additionalAdmins.find((u) => u.email.toLowerCase() === email.toLowerCase());
    }

    if (!matchedUser) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isValid = await bcrypt.compare(password, matchedUser.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    matchedUser.lastLogin = new Date().toISOString();
    saveDb(db);
    addActivityLog(matchedUser.name, 'Login', 'Login ke Dashboard CMS');

    const token = jwt.sign(
      { id: matchedUser.id, email: matchedUser.email, name: matchedUser.name, role: matchedUser.role || 'Super Admin' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: matchedUser.id,
        email: matchedUser.email,
        name: matchedUser.name,
        avatar: matchedUser.avatar,
        role: matchedUser.role || 'Super Admin',
      },
    });
  });

  // Verify Auth session
  app.get('/api/auth/me', authenticateAdmin, (req, res) => {
    const db = getDb();
    res.json({
      user: {
        id: db.admin.id,
        email: db.admin.email,
        name: db.admin.name,
        avatar: db.admin.avatar,
        role: db.admin.role || 'Super Admin',
      },
    });
  });

  // Change Password
  app.post('/api/auth/change-password', authenticateAdmin, async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new password are required.' });
    }

    const db = getDb();
    const isValid = await bcrypt.compare(currentPassword, db.admin.passwordHash);
    if (!isValid) {
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }

    db.admin.passwordHash = await bcrypt.hash(newPassword, 10);
    saveDb(db);
    addActivityLog(db.admin.name, 'Perubahan Pengaturan', 'Mengubah password akun admin');

    res.json({ message: 'Password updated successfully.' });
  });

  // Public Portfolio Info (Profile, Skills, Experiences, Education, Certificates, Socials, Blog)
  app.get('/api/portfolio-info', (req, res) => {
    const db = getDb();
    res.json({
      profile: db.profile,
      experiences: db.experiences,
      education: db.education,
      skills: db.skills,
      certificates: db.certificates,
      socialLinks: db.socialLinks,
      blogPosts: db.blogPosts,
      siteAppearance: db.siteAppearance,
      systemSettings: db.systemSettings,
    });
  });

  // Update Profile Info (Admin)
  app.put('/api/portfolio-info/profile', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.profile = { ...db.profile, ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', 'Memperbarui informasi profil pengembang');
    res.json({ profile: db.profile, message: 'Profile updated successfully.' });
  });

  // Projects API
  app.get('/api/projects', (req, res) => {
    const projects = getProjects();
    res.json(projects);
  });

  app.post('/api/projects', authenticateAdmin, (req, res) => {
    const { title, description, category, thumbnail, tags, githubUrl, demoUrl, featured, status, longDescription } = req.body;
    if (!title || !description || !category) {
      return res.status(400).json({ error: 'Title, description and category are required.' });
    }

    const newProject = addProject({
      title,
      description,
      longDescription: longDescription || description,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      tags: tags || ['TypeScript', 'React'],
      githubUrl: githubUrl || '#',
      demoUrl: demoUrl || '#',
      category: category || 'Fullstack',
      featured: Boolean(featured),
      status: status || 'Completed',
      stars: 0,
    });

    res.status(201).json(newProject);
  });

  app.put('/api/projects/:id', authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const updated = updateProject(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    res.json(updated);
  });

  app.delete('/api/projects/:id', authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const success = deleteProject(id);
    if (!success) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    res.json({ message: 'Project deleted successfully.' });
  });

  // Messages API
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All form fields are required.' });
    }

    const newMsg = addMessage({ name, email, subject, message });
    res.status(201).json({ message: 'Message sent successfully!', messageData: newMsg });
  });

  app.get('/api/messages', authenticateAdmin, (req, res) => {
    const messages = getMessages();
    res.json(messages);
  });

  app.patch('/api/messages/:id/read', authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const { read } = req.body;
    const updated = markMessageRead(id, Boolean(read));
    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    res.json(updated);
  });

  app.delete('/api/messages/:id', authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const success = deleteMessage(id);
    if (!success) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    res.json({ message: 'Message deleted successfully.' });
  });

  // --- MEDIA MANAGER API ---
  app.get('/api/media', authenticateAdmin, (req, res) => {
    const db = getDb();
    res.json(db.mediaFiles);
  });

  app.post('/api/media', authenticateAdmin, (req, res) => {
    const { name, url, type, sizeKb } = req.body;
    if (!name || !url) return res.status(400).json({ error: 'File name and URL are required.' });

    const db = getDb();
    const newMedia = {
      id: `med-${Date.now()}`,
      name,
      url,
      type: type || 'image',
      sizeKb: sizeKb || 350,
      uploadedAt: new Date().toISOString(),
    };
    db.mediaFiles.unshift(newMedia);
    saveDb(db);
    addActivityLog('Admin User', 'Upload Media', `Mengunggah media file: ${name}`);
    res.status(201).json(newMedia);
  });

  app.delete('/api/media/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    const file = db.mediaFiles.find((m) => m.id === req.params.id);
    db.mediaFiles = db.mediaFiles.filter((m) => m.id !== req.params.id);
    saveDb(db);
    if (file) addActivityLog('Admin User', 'Hapus Data', `Menghapus file media: ${file.name}`);
    res.json({ message: 'File deleted.' });
  });

  // --- SKILLS CRUD ---
  app.get('/api/skills', (req, res) => {
    res.json(getDb().skills);
  });

  app.put('/api/skills', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.skills = req.body;
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', 'Memperbarui daftar skills & keahlian');
    res.json({ skills: db.skills });
  });

  // --- EXPERIENCE CRUD ---
  app.get('/api/experiences', (req, res) => {
    res.json(getDb().experiences);
  });

  app.post('/api/experiences', authenticateAdmin, (req, res) => {
    const db = getDb();
    const newExp = { id: `exp-${Date.now()}`, ...req.body };
    db.experiences.unshift(newExp);
    saveDb(db);
    addActivityLog('Admin User', 'Tambah Data', `Menambahkan pengalaman: ${newExp.role} di ${newExp.company}`);
    res.status(201).json(newExp);
  });

  app.put('/api/experiences/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    const idx = db.experiences.findIndex((e) => e.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Experience not found.' });
    db.experiences[idx] = { ...db.experiences[idx], ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', `Memperbarui pengalaman ID ${req.params.id}`);
    res.json(db.experiences[idx]);
  });

  app.delete('/api/experiences/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.experiences = db.experiences.filter((e) => e.id !== req.params.id);
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus pengalaman ID ${req.params.id}`);
    res.json({ message: 'Experience deleted.' });
  });

  // --- EDUCATION CRUD ---
  app.get('/api/education', (req, res) => {
    res.json(getDb().education);
  });

  app.post('/api/education', authenticateAdmin, (req, res) => {
    const db = getDb();
    const newEdu = { id: `edu-${Date.now()}`, ...req.body };
    db.education.unshift(newEdu);
    saveDb(db);
    addActivityLog('Admin User', 'Tambah Data', `Menambahkan pendidikan: ${newEdu.degree}`);
    res.status(201).json(newEdu);
  });

  app.put('/api/education/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    const idx = db.education.findIndex((e) => e.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Education not found.' });
    db.education[idx] = { ...db.education[idx], ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', `Memperbarui pendidikan ID ${req.params.id}`);
    res.json(db.education[idx]);
  });

  app.delete('/api/education/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.education = db.education.filter((e) => e.id !== req.params.id);
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus pendidikan ID ${req.params.id}`);
    res.json({ message: 'Education deleted.' });
  });

  // --- CERTIFICATES CRUD ---
  app.get('/api/certificates', (req, res) => {
    res.json(getDb().certificates);
  });

  app.post('/api/certificates', authenticateAdmin, (req, res) => {
    const db = getDb();
    const newCert = { id: `cert-${Date.now()}`, ...req.body };
    db.certificates.unshift(newCert);
    saveDb(db);
    addActivityLog('Admin User', 'Tambah Data', `Menambahkan sertifikat: ${newCert.title}`);
    res.status(201).json(newCert);
  });

  app.put('/api/certificates/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    const idx = db.certificates.findIndex((c) => c.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Certificate not found.' });
    db.certificates[idx] = { ...db.certificates[idx], ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', `Memperbarui sertifikat ID ${req.params.id}`);
    res.json(db.certificates[idx]);
  });

  app.delete('/api/certificates/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.certificates = db.certificates.filter((c) => c.id !== req.params.id);
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus sertifikat ID ${req.params.id}`);
    res.json({ message: 'Certificate deleted.' });
  });

  // --- SOCIAL MEDIA CRUD ---
  app.get('/api/socials', (req, res) => {
    res.json(getDb().socialLinks);
  });

  app.put('/api/socials', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.socialLinks = req.body;
    saveDb(db);
    addActivityLog('Admin User', 'Perubahan Pengaturan', 'Memperbarui link media sosial');
    res.json({ socialLinks: db.socialLinks });
  });

  // --- BLOG POSTS CRUD ---
  app.get('/api/blog', (req, res) => {
    res.json(getDb().blogPosts);
  });

  app.post('/api/blog', authenticateAdmin, (req, res) => {
    const db = getDb();
    const newPost = {
      id: `post-${Date.now()}`,
      slug: req.body.title ? req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') : `post-${Date.now()}`,
      readTime: '5 min read',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...req.body,
    };
    db.blogPosts.unshift(newPost);
    saveDb(db);
    addActivityLog('Admin User', 'Tambah Data', `Menulis artikel blog baru: ${newPost.title}`);
    res.status(201).json(newPost);
  });

  app.put('/api/blog/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    const idx = db.blogPosts.findIndex((b) => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Blog post not found.' });
    db.blogPosts[idx] = { ...db.blogPosts[idx], ...req.body, updatedAt: new Date().toISOString() };
    saveDb(db);
    addActivityLog('Admin User', 'Edit Data', `Memperbarui artikel blog: ${db.blogPosts[idx].title}`);
    res.json(db.blogPosts[idx]);
  });

  app.delete('/api/blog/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.blogPosts = db.blogPosts.filter((b) => b.id !== req.params.id);
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus artikel blog ID ${req.params.id}`);
    res.json({ message: 'Blog post deleted.' });
  });

  // --- SITE APPEARANCE & SYSTEM SETTINGS ---
  app.get('/api/site-appearance', (req, res) => {
    res.json(getDb().siteAppearance);
  });

  app.put('/api/site-appearance', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.siteAppearance = { ...db.siteAppearance, ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Perubahan Pengaturan', 'Mengubah konfigurasi tampilan website');
    res.json({ siteAppearance: db.siteAppearance });
  });

  app.get('/api/system-settings', authenticateAdmin, (req, res) => {
    res.json(getDb().systemSettings);
  });

  app.put('/api/system-settings', authenticateAdmin, (req, res) => {
    const db = getDb();
    db.systemSettings = { ...db.systemSettings, ...req.body };
    saveDb(db);
    addActivityLog('Admin User', 'Perubahan Pengaturan', 'Mengubah konfigurasi sistem SEO & Maintenance Mode');
    res.json({ systemSettings: db.systemSettings });
  });

  // --- ACTIVITY LOGS & ANALYTICS ---
  app.get('/api/activity-logs', authenticateAdmin, (req, res) => {
    res.json(getDb().activityLogs);
  });

  app.get('/api/analytics', authenticateAdmin, (req, res) => {
    res.json(getAnalyticsData());
  });

  // --- ADMIN USERS MANAGEMENT ---
  app.get('/api/admin/users', authenticateAdmin, (req, res) => {
    const db = getDb();
    const primary = {
      id: db.admin.id,
      email: db.admin.email,
      name: db.admin.name,
      avatar: db.admin.avatar,
      role: db.admin.role || 'Super Admin',
      lastLogin: db.admin.lastLogin,
    };
    const additional = (db.additionalAdmins || []).map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      avatar: u.avatar,
      role: u.role,
      lastLogin: u.lastLogin,
    }));
    res.json([primary, ...additional]);
  });

  app.post('/api/admin/users', authenticateAdmin, async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password required.' });

    const db = getDb();
    if (!db.additionalAdmins) db.additionalAdmins = [];

    const passwordHash = await bcrypt.hash(password, 10);
    const newAdmin = {
      id: `adm-${Date.now()}`,
      name,
      email,
      passwordHash,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      role: role || 'Content Editor',
      lastLogin: new Date().toISOString(),
    };

    db.additionalAdmins.push(newAdmin);
    saveDb(db);
    addActivityLog('Admin User', 'Tambah Data', `Menambahkan akun admin baru: ${email}`);
    res.status(201).json({ id: newAdmin.id, name, email, role: newAdmin.role });
  });

  app.delete('/api/admin/users/:id', authenticateAdmin, (req, res) => {
    const db = getDb();
    if (req.params.id === db.admin.id) return res.status(400).json({ error: 'Tidak dapat menghapus Super Admin utama.' });

    db.additionalAdmins = (db.additionalAdmins || []).filter((u) => u.id !== req.params.id);
    saveDb(db);
    addActivityLog('Admin User', 'Hapus Data', `Menghapus akun admin ID ${req.params.id}`);
    res.json({ message: 'Admin deleted.' });
  });

  // --- BACKUP & RESTORE API ---
  app.get('/api/backup/export', authenticateAdmin, (req, res) => {
    const db = getDb();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="sky-portfolio-backup-2026.json"');
    res.send(JSON.stringify(db, null, 2));
  });

  app.post('/api/backup/restore', authenticateAdmin, (req, res) => {
    try {
      const backupData = req.body;
      if (!backupData || !backupData.profile || !backupData.projects) {
        return res.status(400).json({ error: 'Data backup tidak valid.' });
      }

      saveDb(backupData);
      addActivityLog('Admin User', 'Perubahan Pengaturan', 'Melakukan restore database dari file backup JSON');
      res.json({ message: 'Database berhasil dipulihkan.' });
    } catch (e) {
      res.status(500).json({ error: 'Gagal memulihkan database.' });
    }
  });

  // Stats
  app.get('/api/stats', authenticateAdmin, (req, res) => {
    const stats = getDashboardStats();
    res.json(stats);
  });

  app.post('/api/stats/visit', (req, res) => {
    const { page } = req.body;
    recordVisitorHit(page || '/');
    res.json({ status: 'ok' });
  });

  // Gemini AI Assistant Chat Endpoint
  app.post('/api/chat', async (req, res) => {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message prompt is required.' });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: `Halo! Saya SkyAI Assistant untuk Adrian Pratama. Sayangnya API Key Gemini belum terkonfigurasi di server, namun Anda bisa menghubungi Adrian secara langsung melalui form Contact di bawah atau via email adrian@skyportfolio.dev!`,
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const db = getDb();

      const systemPrompt = `You are SkyAI, an intelligent, professional, and friendly AI assistant for Adrian Pratama's modern 2026 Developer Portfolio website.
Developer Profile:
Name: ${db.profile.name}
Title: ${db.profile.title}
Location: ${db.profile.location}
Bio: ${db.profile.bio}
Availability: ${db.profile.availability}
Email: ${db.profile.email}

Key Projects:
${db.projects.map((p) => `- ${p.title} (${p.category}): ${p.description}`).join('\n')}

Technical Skills:
- Frontend: React 19, Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion
- Backend: Node.js, Express, Go, PostgreSQL, Prisma ORM, Redis
- Cloud & DevOps: Docker, Kubernetes, GCP, GitHub Actions, Vercel

Respond warmly in concise, professional Indonesian or English (matching the user's language). Highlight Adrian's skills, experience, or invite the user to fill out the contact form. Keep answers under 3-4 sentences.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + '\n\nUser Question: ' + message }] },
        ],
      });

      const replyText = response.text || 'Maaf, terjadi masalah saat memproses tanggapan. Silakan coba lagi.';
      return res.json({ reply: replyText });
    } catch (err: any) {
      console.error('Gemini Chat Error:', err);
      return res.json({
        reply: 'Halo! Terjadi kendala teknis sementara. Anda bisa mengirimkan pesan langsung ke Adrian via form kontak di bawah.',
      });
    }
  });

  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sky Portfolio Server running on http://localhost:${PORT}`);
  });
}

startServer();
