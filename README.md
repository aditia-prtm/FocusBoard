<div align="center">
  <img src="public/logo-horizontal-dark.png" alt="FocusBoard Logo" width="300" />

  <p>
    <strong>Papan Kanban per proyek, Timer Fokus Pomodoro, dan Statistik Produktivitas dalam satu ruang kerja.</strong>
  </p>

  <p>
    <a href="https://foocusboard.vercel.app/">Live Demo</a>
    ·
    <a href="#fitur-utama">Fitur Utama</a>
    ·
    <a href="#menjalankan-secara-lokal">Instalasi Lokal</a>
    ·
    <a href="#arsitektur--struktur-proyek">Arsitektur</a>
    ·
    <a href="#deploy-ke-vercel">Deploy</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-Animated-0055FF?logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Supabase-Auth_%26_Postgres-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" />
  </p>
</div>

---

## Ringkasan

**FocusBoard** adalah aplikasi web produktivitas yang dirancang untuk membantu mahasiswa dan pembuat proyek pribadi memisahkan tugas per proyek, mulai bekerja tanpa distraksi menggunakan timer Pomodoro, dan memantau progres mingguan secara terukur.

Berbeda dari daftar to-do biasa yang hanya mencatat pekerjaan, FocusBoard menghubungkan langsung setiap kartu tugas dengan sesi fokus berbasis timestamp dan statistik harian.

---

## Fitur Utama

- **Landing Page & Demo Interaktif**: Hero bertema *Deep Indigo Twilight* dengan animasi Framer Motion, efek *parallax scroll*, maskot **FocusBuddy**, serta demo mini-Kanban dan timer Pomodoro yang bisa langsung dicoba sebelum mendaftar.
- **Autentikasi Terlindungi**: Pendaftaran dan login menggunakan email dan kata sandi via Supabase Auth, dilengkapi validasi input, tombol lihat/sembunyikan kata sandi, *loading screen* beranimasi, serta proteksi rute privat.
- **Dashboard Harian**: Ringkasan tugas dengan deadline hari ini, tugas terlambat, total menit fokus hari ini, indikator *streak* harian, dan daftar 5 tugas berstatus `Doing` dengan tombol **Mulai Fokus** instan.
- **Manajemen Proyek**: Buat, ubah, arsipkan, pulihkan, dan hapus proyek lengkap dengan pilihan warna preset serta daftar proyek aktif di sidebar.
- **Papan Kanban & Drag-and-Drop**: Tiga kolom (`To Do`, `Doing`, `Done`) dengan *fractional indexing* dan *optimistic update* (otomatis *rollback* jika penyimpanan gagal).
- **Detail Tugas & Subtugas**: Pengaturan prioritas (`Rendah`, `Sedang`, `Tinggi`), tanggal deadline dengan penanda **Terlambat** otomatis, checklist subtugas beserta progresnya, serta filter prioritas dan pencarian judul tugas.
- **Timer Fokus Pomodoro**: Timer berbasis *timestamp* yang tersimpan di `localStorage` sehingga tetap akurat meski berpindah tab atau memuat ulang halaman. Sesi minimal 1 menit otomatis tersimpan ke database.
- **Statistik & Streak**: Grafik batang waktu fokus 7 hari terakhir, distribusi waktu fokus per proyek, jumlah tugas selesai mingguan, dan perhitungan *streak* harian (zona waktu `Asia/Jakarta`).
- **Halaman Profil & Pengaturan Timer**: Kelola nama tampilan, peran/jurusan, bio, target fokus harian, warna avatar, serta durasi fokus dan istirahat Pomodoro di satu halaman (`/profile`).
- **Responsif Desktop & Mobile**: Sidebar desktop yang dapat diciutkan (*collapsible*) serta *Bottom Navigation Bar* dan *floating timer bar* pada tampilan mobile.

---

## Tech Stack

| Kategori | Teknologi |
|---|---|
| **Framework & Build** | React 19, Vite 8 (JavaScript, non-TypeScript) |
| **Styling & Tipografi** | Tailwind CSS v4, Plus Jakarta Sans |
| **Animasi** | Framer Motion |
| **Routing & State** | React Router DOM v7, TanStack Query v5 |
| **Drag & Drop** | `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` |
| **Grafik & Ikon** | Recharts, Lucide React |
| **Utilitas & Notifikasi** | `date-fns`, `react-hot-toast` |
| **Backend (BaaS)** | Supabase (Auth, PostgreSQL, Row Level Security, RPC) |

---

## Arsitektur & Struktur Proyek

Aplikasi menerapkan alur data satu arah:

```text
Page / Component ──► Custom Hook (TanStack Query) ──► src/api/*.js ──► Supabase Client
```

Komponen dan halaman tidak memanggil `supabase` secara langsung; seluruh akses data dikelola melalui lapisan `api/` dan di-cache oleh TanStack Query.

```text
focusboard/
├── docs/                          # PRD, ARCHITECTURE, DATABASE, ROADMAP, UI_GUIDELINES
├── public/                        # Aset statis (favicon.png, logo-horizontal-dark.png)
├── supabase/
│   ├── schema.sql                 # Skema dasar: tabel, index, trigger, RLS, fungsi RPC
│   └── migrations/                # Migrasi inkremental setelah schema.sql
├── src/
│   ├── api/                       # Fungsi akses Supabase (projects, tasks, subtasks, stats, settings, profile)
│   ├── components/
│   │   ├── auth/                  # AuthLayout
│   │   ├── focus/                 # FocusBar, FocusButton
│   │   ├── kanban/                # KanbanBoard, KanbanColumn, TaskCard
│   │   ├── landing/               # HeroScene, WorkflowShowcase, FaqSection
│   │   ├── layout/                # AppLayout, Sidebar, MobileBottomNav, ProtectedRoute
│   │   ├── projects/              # ProjectCard, ProjectFormModal
│   │   ├── stats/                 # StatCard, FocusChart, ProjectFocusChart
│   │   ├── tasks/                 # TaskModal, SubtaskList, PriorityBadge, DueBadge
│   │   └── ui/                    # Button, Input, Modal, ConfirmDialog, EmptyState, Spinner, LoadingScreen
│   ├── contexts/                  # AuthContext, FocusTimerContext
│   ├── hooks/                     # React Query hooks
│   ├── lib/                       # supabaseClient, queryClient
│   ├── pages/                     # LandingPage, LoginPage, RegisterPage, DashboardPage, ProjectsPage, ProjectBoardPage, StatsPage, ProfilePage, NotFoundPage
│   └── utils/                     # constants, dates, position, auth
├── .env.example
├── vercel.json                    # Konfigurasi rewrite SPA untuk Vercel
└── package.json
```

---

## Skema Database (Supabase)

Database terdiri dari 6 tabel yang seluruhnya dilindungi **Row Level Security (RLS)** berbasis `auth.uid()`:

- `projects` — daftar proyek pengguna beserta warna dan status arsip.
- `tasks` — tugas per proyek dengan `status`, `priority`, `due_date`, `position`, dan `completed_at` (diisi otomatis oleh trigger).
- `subtasks` — daftar checklist per tugas.
- `focus_sessions` — catatan durasi sesi fokus per tugas.
- `user_settings` — preferensi durasi fokus dan istirahat Pomodoro.
- `profiles` — informasi profil pengguna (`full_name`, `role_title`, `bio`, `daily_goal_minutes`, `avatar_color`).

Statistik dihitung di sisi database melalui fungsi RPC: `get_daily_focus`, `get_focus_by_project`, `get_completed_count`, dan `get_streak`.

---

## Menjalankan Secara Lokal

### Prasyarat

- Node.js versi 18 atau lebih baru
- Akun dan proyek [Supabase](https://supabase.com)

### Langkah Instalasi

1. **Clone repositori dan pasang dependency**

   ```bash
   git clone <url-repositori-anda>
   cd focusboard
   npm install
   ```

2. **Siapkan database di Supabase**

   - Buka **Supabase Dashboard → SQL Editor → New query**.
   - Jalankan seluruh isi [`supabase/schema.sql`](supabase/schema.sql).
   - Jalankan file migrasi di `supabase/migrations/` secara berurutan:
     1. [`20261216155200_grant_authenticated_tables.sql`](supabase/migrations/20261216155200_grant_authenticated_tables.sql)
     2. [`20261220102500_create_profiles_table.sql`](supabase/migrations/20261220102500_create_profiles_table.sql)

3. **Konfigurasi environment variable**

   Salin `.env.example` menjadi `.env`:

   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxx.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxx
   ```

   > Catatan: `src/lib/supabaseClient.js` mendukung `VITE_SUPABASE_PUBLISHABLE_KEY` maupun `VITE_SUPABASE_ANON_KEY`. Jangan pernah memakai `service_role` key di frontend.

4. **Jalankan server development**

   ```bash
   npm run dev
   ```

### Perintah Lainnya

```bash
npm run build        # Build produksi ke folder dist/
npm run preview      # Pratinjau hasil build produksi
npx eslint src       # Pemeriksaan lint pada kode sumber src/
```

---

## Deploy ke Vercel

1. Push repositori ke GitHub dan import proyek di [Vercel](https://vercel.com) menggunakan preset **Vite**.
2. Isi Environment Variables di pengaturan proyek Vercel (`Production`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` (atau `VITE_SUPABASE_ANON_KEY`)
3. Di **Supabase Dashboard → Authentication → URL Configuration**, tambahkan domain Vercel Anda ke **Site URL** dan **Redirect URLs**.
4. File [`vercel.json`](vercel.json) sudah dikonfigurasi untuk me-rewrite semua rute ke `/index.html` agar *refresh* pada rute SPA tidak menghasilkan 404.

---

## Live Demo & Cuplikan Antarmuka

- **Live Demo**: [https://foocusboard.vercel.app/](https://foocusboard.vercel.app/)

![Cuplikan Antarmuka FocusBoard](public/hero.png)

---

## Dokumentasi Terkait

- [`docs/PRD.md`](docs/PRD.md) — Spesifikasi produk dan acceptance criteria
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Arsitektur teknis dan konvensi kode
- [`docs/DATABASE.md`](docs/DATABASE.md) — Skema database dan riwayat migrasi
- [`docs/UI_GUIDELINES.md`](docs/UI_GUIDELINES.md) — Panduan komponen dan antarmuka
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — Rencana pengembangan bertahap
- [`CHANGELOG.md`](CHANGELOG.md) — Catatan perubahan aplikasi
