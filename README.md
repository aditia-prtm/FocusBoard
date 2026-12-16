# FocusBoard

Aplikasi web produktivitas yang menggabungkan **papan Kanban per proyek**, **timer fokus (Pomodoro)** per tugas, dan **dashboard statistik & streak harian**. Dibangun dengan React (Vite, JavaScript), Tailwind CSS v4, dan Supabase.

## Fitur Utama

- **Landing Page & Autentikasi**: halaman sambutan publik, register, login, dan proteksi rute via Supabase Auth.
- **Manajemen Proyek**: buat, ubah, arsipkan, dan hapus proyek lengkap dengan pilihan warna preset.
- **Papan Kanban & Drag-and-Drop**: 3 kolom (`To Do`, `Doing`, `Done`) dengan *optimistic update* dan *fractional indexing*.
- **Detail Tugas**: prioritas (`Rendah`, `Sedang`, `Tinggi`), deadline + penanda **Terlambat**, checklist subtugas dengan progres kartu, serta filter & pencarian sisi klien.
- **Timer Fokus (Pomodoro)**: timer berbasis timestamp yang tersimpan di `localStorage` (tetap akurat saat pindah tab atau refresh), otomatis mencatat sesi ke database, dan durasi dapat diatur di halaman Pengaturan.
- **Dashboard & Statistik**: ringkasan tugas hari ini/terlambat, daftar 5 tugas `Doing`, grafik batang waktu fokus 7 hari, grafik fokus per proyek, dan *streak* harian.
- **Dark Mode**: tema terang/gelap yang mengikuti preferensi sistem dan dapat diubah kapan saja dari Sidebar, Pengaturan, atau Landing Page.

## Tech Stack

- **Frontend**: React 19, Vite, JavaScript, Tailwind CSS v4
- **Routing & State**: React Router DOM, TanStack Query
- **UI & Visualisasi**: `@dnd-kit` (core, sortable, utilities), Recharts, Lucide React, `date-fns`, `react-hot-toast`
- **Backend (BaaS)**: Supabase (Auth, PostgreSQL, Row Level Security, RPC)

## Menjalankan Secara Lokal

1. Clone repositori dan pasang dependency:
   ```bash
   npm install
   ```
2. Buat project baru di [supabase.com](https://supabase.com), buka **SQL Editor**, lalu jalankan seluruh isi `supabase/schema.sql` dan file migrasi di `supabase/migrations/`.
3. Salin `.env.example` menjadi `.env`, lalu isi kredensial project Supabase Anda:
   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxx.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxx
   ```
4. Jalankan server development:
   ```bash
   npm run dev
   ```
5. Untuk build produksi:
   ```bash
   npm run build
   ```

## Deploy ke Vercel

1. Push kode ke GitHub, lalu import repository di Vercel dengan framework preset **Vite**.
2. Tambahkan environment variable `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` di pengaturan Vercel.
3. Di **Supabase → Authentication → URL Configuration**, tambahkan URL Vercel Anda ke **Site URL** dan **Redirect URLs**.
4. File `vercel.json` sudah tersedia untuk menangani *routing* SPA agar refresh halaman tidak menghasilkan 404.

## Screenshot & Demo

- **Live Demo**: *(tambahkan tautan Vercel Anda setelah deploy)*
- **Screenshot**: *(tambahkan screenshot aplikasi Anda di sini)*
