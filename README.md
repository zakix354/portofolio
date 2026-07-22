# Portfolio Sky — Website Portofolio + Admin Panel (Next.js App Router)

Website portofolio modern dengan Sky Theme (day/night), efek glassmorphism, dan
panel admin (login, CRUD proyek, inbox pesan).

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local
# generate hash password admin:
node -e "console.log(require('bcryptjs').hashSync('password-anda', 10))"
# tempel hasilnya ke ADMIN_PASSWORD_HASH di .env.local
npm run dev
```

Buka http://localhost:3000 untuk halaman publik, dan
http://localhost:3000/admin/login untuk login admin (gunakan ADMIN_EMAIL
dan password asli yang tadi di-hash).

## Catatan penting soal storage

Untuk mempermudah setup tanpa perlu database eksternal, proyek ini
menyimpan data Proyek & Pesan di file JSON (`src/data/*.json`) melalui
`src/lib/db.ts`. Ini cocok untuk development/demo, tetapi **tidak cocok
untuk deployment serverless** (misalnya Vercel) karena filesystem di sana
read-only/ephemeral. Untuk production, ganti isi `src/lib/db.ts` dengan
query ke database sungguhan (Postgres via Prisma, Supabase, MongoDB, dll)
— seluruh kode di atasnya (API routes, komponen admin) sudah dipisah rapi
sehingga tinggal mengganti implementasi `db.ts` saja.

## Struktur Proyek

```
src/
  app/                  Routing (App Router)
    admin/              Halaman admin (login, dashboard, proyek, pesan)
    api/                Route Handlers (REST API)
    page.tsx            Landing page publik
  components/
    layout/             Navbar, Footer, ThemeToggle
    sections/           Hero, About, Projects, Contact
    ui/                 ProjectCard, GlassCard, Badge (reusable)
    admin/              Komponen khusus panel admin
  lib/                  auth.ts, db.ts, session.ts
  context/              ThemeContext (day/night)
  types/                Tipe data TypeScript bersama
  data/                 Penyimpanan JSON (dev only)
```
