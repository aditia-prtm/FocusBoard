# FocusBoard

Aplikasi web produktivitas: **to-do list berbasis proyek (Kanban)** + **timer fokus (Pomodoro)** + **dashboard statistik**.
Dibuat dengan React (Vite, JavaScript) dan Supabase.

> Status: dalam pengembangan. Lihat `docs/ROADMAP.md` untuk progres.

## Fitur

- Login dan register (Supabase Auth)
- Proyek dan tugas dengan papan Kanban (drag and drop)
- Prioritas, deadline, dan subtugas
- Timer fokus per tugas, waktunya tercatat otomatis
- Dashboard dan grafik statistik, streak harian
- Dark mode

## Tech stack

React, Vite, Tailwind CSS v4, React Router, TanStack Query, dnd-kit, Recharts, Supabase (Auth, Postgres, RLS).

## Menjalankan secara lokal

1. Clone repo dan pasang dependency:
   ```bash
   npm install
   ```
2. Buat project di [supabase.com](https://supabase.com), lalu buka **SQL Editor** dan jalankan isi `supabase/schema.sql`.
3. Salin `.env.example` menjadi `.env`, isi:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
   Nilainya ada di Supabase → Project Settings → API.
4. Jalankan:
   ```bash
   npm run dev
   ```

## Dokumentasi

| File | Isi |
|------|-----|
| `AGENTS.md` | Aturan untuk AI Agent (termasuk protokol perubahan database) |
| `docs/PRD.md` | Kebutuhan produk dan acceptance criteria |
| `docs/ARCHITECTURE.md` | Arsitektur dan konvensi kode |
| `docs/ROADMAP.md` | Phase pengerjaan |
| `docs/DATABASE.md` | Skema, RLS, riwayat migrasi |
| `docs/UI_GUIDELINES.md` | Panduan tampilan |
| `CHANGELOG.md` | Catatan perubahan |

## Perubahan database

Skema dasar di `supabase/schema.sql`. Setiap perubahan berikutnya berupa file baru di `supabase/migrations/` (pakai `_TEMPLATE.sql`) dan dijalankan manual di SQL Editor.

## Screenshot dan demo

(Tambahkan setelah Phase 8.)