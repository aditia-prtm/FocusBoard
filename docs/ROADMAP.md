# ROADMAP — FocusBoard

> Panduan kerja berurutan untuk developer dan AI agent. Kerjakan **satu phase per sesi**, sesuai urutan. Jangan mulai phase berikutnya sebelum semua *Definition of Done* phase saat ini terpenuhi.
> Rujukan: `PRD.md` (apa), `ARCHITECTURE.md` (bagaimana), `supabase/schema.sql` (database).

**Cara memakai**
- Centang `[x]` pada tugas yang sudah selesai.
- Setiap phase diakhiri dengan `npm run build` tanpa error dan satu commit git dengan pesan `phase-N: <ringkasan>`.

**Ringkasan phase**

| Phase | Nama | Hasil utama |
|-------|------|-------------|
| 0 | Setup proyek | Vite + Tailwind + Supabase terhubung |
| 1 | Autentikasi | Register, login, logout, route terlindungi |
| 2 | Layout dan Proyek | Sidebar, CRUD proyek |
| 3 | Tugas (list) | CRUD tugas dalam proyek |
| 4 | Kanban | Papan 3 kolom + drag and drop |
| 5 | Detail tugas | Prioritas, deadline, subtugas, filter |
| 6 | Timer fokus | Pomodoro tersimpan ke database |
| 7 | Dashboard dan Statistik | Ringkasan, grafik, streak |
| 8 | Polish dan Deploy | Dark mode, state kosong/error, responsif, deploy |
| 9 | Opsional | Realtime, gamifikasi, kolaborasi |

---

## Phase 0 — Setup proyek

**Tujuan**: kerangka proyek berjalan dan terhubung ke Supabase.

**Tugas**
- [x] Buat proyek: `npm create vite@latest focusboard -- --template react`
- [x] Pasang dependency:
  `npm i @supabase/supabase-js @tanstack/react-query react-router-dom @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities recharts lucide-react date-fns react-hot-toast`
- [x] Pasang Tailwind v4: `npm i tailwindcss @tailwindcss/vite`, tambahkan plugin di `vite.config.js`, lalu isi `src/index.css` sesuai `ARCHITECTURE.md` bagian 12.
- [x] Buat project baru di Supabase. Buka **SQL Editor**, jalankan seluruh isi `supabase/schema.sql`. *(dikerjakan manual oleh pengguna)*
- [x] Di Supabase → Authentication → Providers → Email: untuk development, matikan **Confirm email** agar register langsung bisa login. *(dikerjakan manual oleh pengguna)*
- [x] Buat `.env` dan `.env.example` dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`; pastikan `.env` ada di `.gitignore`. *(agent membuat `.env.example`; `.env` diisi pengguna)*
- [x] Buat struktur folder kosong sesuai `ARCHITECTURE.md` bagian 3.
- [x] Buat `src/lib/supabaseClient.js` dan `src/lib/queryClient.js`.
- [x] Bungkus aplikasi di `main.jsx` dengan `QueryClientProvider`, `BrowserRouter`, dan `<Toaster />`.
- [x] Bersihkan file bawaan template (logo, CSS demo).
- [x] Tambahkan konstanta di `src/utils/constants.js`: `STATUS`, `PRIORITY`, `PROJECT_COLORS`, `DEFAULT_FOCUS_MIN = 25`, `DEFAULT_BREAK_MIN = 5`, `TIMEZONE = 'Asia/Jakarta'`.

**Definition of Done**
- `npm run dev` menampilkan halaman sederhana tanpa error di console.
- Tabel `projects`, `tasks`, `subtasks`, `focus_sessions`, `user_settings` terlihat di Supabase Table Editor, RLS tertulis *enabled*.
- Sebuah panggilan uji ke Supabase (misal `supabase.auth.getSession()`) berjalan tanpa error (hapus kode ujinya setelah itu).

---

## Phase 1 — Autentikasi

**Tujuan**: pengguna bisa daftar, masuk, keluar; halaman privat terlindungi. (PRD F-01)

**Tugas**
- [x] `AuthContext.jsx`: `user`, `session`, `loading`, `signIn`, `signUp`, `signOut`; gunakan `getSession` + `onAuthStateChange`.
- [x] `ProtectedRoute.jsx` dan aturan redirect untuk halaman publik.
- [x] Komponen UI dasar: `Button`, `Input`, `Spinner`.
- [x] `LoginPage.jsx` dan `RegisterPage.jsx` dengan validasi (email valid, password ≥ 6) dan pesan error dari Supabase.
- [x] `signOut` memanggil `queryClient.clear()`.
- [x] Route di `App.jsx`: `/login`, `/register`, `/` (placeholder Dashboard, terlindungi), `*` (404). *(ditambah `LandingPage` di `/` saat belum login)*

**Definition of Done**
- Register akun baru → masuk ke `/`.
- Refresh halaman → tetap login.
- Akses `/` saat belum login → diarahkan ke `/login`.
- Logout → kembali ke `/login`, dan login ulang dengan akun lain tidak menampilkan data akun sebelumnya.

---

## Phase 2 — Layout dan Proyek

**Tujuan**: kerangka aplikasi dan manajemen proyek. (PRD F-02)

**Tugas**
- [x] `AppLayout.jsx` dengan `Sidebar` (Dashboard, Proyek, Statistik, Pengaturan) dan area konten (`<Outlet />`). Di mobile, sidebar menjadi menu yang bisa dibuka-tutup.
- [x] Komponen UI: `Modal`, `ConfirmDialog`, `EmptyState`.
- [x] `api/projects.js`: `listProjects`, `createProject`, `updateProject`, `deleteProject`.
- [x] `hooks/useProjects.js`: query + mutasi (invalidate `['projects']`).
- [x] `ProjectsPage.jsx`: grid `ProjectCard`, tombol "Proyek Baru", toggle tampilkan arsip.
- [x] `ProjectFormModal.jsx`: nama, deskripsi, pilihan warna preset; dipakai untuk buat dan edit.
- [x] Aksi arsipkan dan hapus (dengan `ConfirmDialog`).
- [x] Toast sukses/gagal untuk semua mutasi.

**Definition of Done**
- Bisa buat, ubah, arsipkan, hapus proyek; data bertahan setelah refresh.
- Proyek akun A tidak terlihat dari akun B.
- State kosong ("Belum ada proyek") dan loading tampil benar.

---

## Phase 3 — Tugas (tampilan daftar)

**Tujuan**: CRUD tugas lengkap sebelum menambah kompleksitas Kanban. (PRD F-03)

**Tugas**
- [x] `api/tasks.js`: `listTasks(projectId)`, `createTask`, `updateTask`, `deleteTask`.
- [x] `hooks/useTasks.js` dengan key `['tasks', projectId]`.
- [x] `ProjectBoardPage.jsx` (sementara menampilkan tugas sebagai daftar vertikal) dengan judul proyek dan tombol kembali.
- [x] Form tambah tugas cepat (input judul + Enter). Tugas baru: `status = 'todo'`, `position` = posisi terakhir + 1000 (pakai `calcPosition`).
- [x] `TaskModal.jsx`: edit judul dan deskripsi, hapus tugas dengan konfirmasi.
- [x] `utils/position.js` sesuai `ARCHITECTURE.md` bagian 7.

**Definition of Done**
- Bisa tambah, ubah, hapus tugas di sebuah proyek; tersimpan setelah refresh.
- Menghapus proyek ikut menghilangkan tugasnya (cek di Table Editor).

---

## Phase 4 — Kanban dan drag and drop

**Tujuan**: papan 3 kolom dengan pemindahan kartu. (PRD F-04)

**Tugas**
- [x] `KanbanBoard.jsx`, `KanbanColumn.jsx`, `TaskCard.jsx` (kolom: To Do, Doing, Done).
- [x] Pasang `DndContext` + `SortableContext` per kolom dari `@dnd-kit`; gunakan `DragOverlay` agar kartu yang diseret terlihat mulus.
- [x] Gunakan sensor `PointerSensor` dengan `activationConstraint: { distance: 5 }` supaya klik biasa tetap membuka modal.
- [x] Mutasi `moveTask({ id, status, position })` dengan **optimistic update** dan rollback (lihat `ARCHITECTURE.md` bagian 7).
- [x] Trigger database mengisi `completed_at` otomatis; pastikan UI tidak mengirim `completed_at` sendiri.
- [x] Kolom kosong tetap bisa menerima kartu (area drop).
- [x] Mobile: kolom bisa di-scroll horizontal; dukung sentuhan.

**Definition of Done**
- Kartu bisa dipindah antar kolom dan diurutkan ulang; urutan sama setelah refresh.
- Simulasi gagal (matikan internet lalu drag): kartu kembali ke posisi awal dan muncul toast error.
- Memindahkan ke Done mengisi `completed_at`; memindahkan keluar mengosongkannya (cek di Table Editor).

---

## Phase 5 — Detail tugas: prioritas, deadline, subtugas, filter

**Tujuan**: melengkapi data tugas. (PRD F-05, F-06, F-07, F-12)

**Tugas**
- [x] Tambahkan pilihan prioritas dan input tanggal deadline di `TaskModal`.
- [x] `PriorityBadge.jsx` (warna: low abu/hijau, medium kuning, high merah) dan `DueBadge.jsx` (normal, hari ini, **Terlambat** merah).
- [x] `utils/dates.js`: `isOverdue(task)`, `formatDue(date)`, `todayInTimezone()`.
- [x] `api/subtasks.js` + `hooks/useSubtasks.js`: list, tambah, centang, hapus.
- [x] `SubtaskList.jsx` di dalam modal; kartu menampilkan progres `selesai/total` (ambil dari `select('*, subtasks(id,is_done)')` pada `listTasks`).
- [x] Bar filter di papan: pencarian teks (judul) dan filter prioritas, dilakukan di sisi klien.

**Definition of Done**
- Prioritas dan deadline tersimpan dan tampil di kartu.
- Tugas lewat deadline yang belum Done tampil **Terlambat**; saat dipindah ke Done, penanda hilang.
- Subtugas bisa ditambah/dicentang/dihapus, dan progres di kartu ikut berubah.
- Filter menyembunyikan kartu yang tidak cocok tanpa mengubah data.

---

## Phase 6 — Timer fokus

**Tujuan**: sesi fokus yang tercatat. (PRD F-08)

**Tugas**
- [x] `api/focusSessions.js`: `createFocusSession({ task_id, duration_minutes, started_at })`.
- [x] `api/settings.js` + hook: baca/ubah `user_settings` (durasi fokus dan istirahat); buat baris default saat pertama kali bila belum ada (upsert).
- [x] `FocusTimerContext.jsx` sesuai `ARCHITECTURE.md` bagian 8: berbasis timestamp, tersimpan di `localStorage`, satu timer aktif.
- [x] `FocusButton.jsx` di `TaskModal` (Mulai / Berhenti).
- [x] `FocusBar.jsx` di `AppLayout`: nama tugas, sisa waktu, tombol berhenti.
- [x] Logika selesai (simpan sesi, pindah ke istirahat) dan stop manual (simpan jika ≥ 1 menit).
- [x] Notifikasi selesai: toast dan perubahan `document.title`; bunyi opsional.
- [x] Halaman `SettingsPage.jsx` bagian durasi fokus dan istirahat.

**Definition of Done**
- Timer berjalan akurat walau tab dipindah selama beberapa menit.
- Refresh halaman saat timer berjalan → timer lanjut dengan sisa waktu yang benar.
- Setelah sesi selesai, baris baru muncul di `focus_sessions` dengan durasi benar.
- Berhenti sebelum 1 menit tidak menyimpan apa pun; setelah 1 menit menyimpan durasi terlewat.
- Mustahil menjalankan dua timer sekaligus.

---

## Phase 7 — Dashboard dan Statistik

**Tujuan**: ringkasan dan grafik. (PRD F-09, F-10)

**Tugas**
- [x] `api/stats.js` memakai `supabase.rpc(...)` ke fungsi di `schema.sql`: `getDailyFocus(days)` → `get_daily_focus({ p_days, p_tz })`, `getFocusByProject(days)` → `get_focus_by_project({ p_days })`, `getCompletedCount(days)` → `get_completed_count({ p_days })`, `getStreak()` → `get_streak({ p_tz })`. Gunakan `p_tz: 'Asia/Jakarta'`.
- [x] `hooks/useStats.js` dengan query key sesuai `ARCHITECTURE.md` bagian 5.
- [x] `StatCard.jsx` (angka besar + label).
- [x] `DashboardPage.jsx`: sapaan (nama dari email atau metadata), jumlah tugas deadline hari ini, jumlah terlambat, total fokus hari ini, streak, daftar 5 tugas berstatus Doing.
- [x] `FocusChart.jsx` (BarChart recharts, 7 hari) dan `ProjectFocusChart.jsx` (pie/donut atau bar horizontal per proyek, warna sesuai warna proyek).
- [x] `StatsPage.jsx`: gabungkan grafik + total tugas selesai minggu ini.
- [x] Setelah sesi fokus tersimpan atau tugas dipindah ke Done: invalidate `['stats', ...]`.
- [x] State kosong untuk pengguna baru ("Mulai sesi fokus pertamamu").

**Definition of Done**
- Angka di Dashboard dan grafik cocok dengan data di tabel (cek manual dengan 2–3 sesi uji).
- Streak naik bila ada aktivitas hari ini dan berhenti menghitung bila kemarin kosong dan hari ini kosong.
- Pengguna baru melihat tampilan kosong yang rapi, tanpa error.

---

## Phase 8 — Polish dan Deploy

**Tujuan**: siap dipamerkan. (PRD F-11 dan non-functional)

**Tugas**
- [x] `ThemeContext.jsx` + tombol tema di Sidebar/Settings; periksa semua halaman di mode gelap.
- [x] Audit state **loading / kosong / error** di setiap halaman; tambahkan yang kurang.
- [x] Audit responsif di lebar 360px, 768px, 1280px.
- [x] Pintasan keyboard dasar: `Esc` menutup modal, `Enter` mengirim form cepat.
- [x] Hapus `console.log`, kode mati, dan komponen yang tidak dipakai.
- [ ] Tambahkan `vercel.json` (rewrite SPA) dan deploy ke Vercel; atur env var dan Redirect URLs di Supabase. *(file `vercel.json` sudah dibuat; deploy ke Vercel & atur Redirect URLs dilakukan pengguna)*
- [ ] Nyalakan lagi **Confirm email** di Supabase untuk produksi (opsional, sesuaikan kebutuhan demo). *(dikerjakan manual oleh pengguna bila perlu)*
- [x] `README.md`: deskripsi, fitur, screenshot, tech stack, cara menjalankan lokal, tautan demo.

**Definition of Done**
- Alur demo penuh berjalan di versi deploy: register → proyek → tugas → drag → fokus → statistik.
- Tidak ada error merah di console di semua halaman.
- Lighthouse (mobile) minimal 80 untuk Performance dan Accessibility (target, bukan syarat keras).

---

## Phase 9 — Opsional (setelah MVP)

Kerjakan hanya setelah Phase 8 selesai, satu per satu.

- [ ] **Realtime** (F-13): jalankan `alter publication supabase_realtime add table public.tasks;`, lalu subscribe di hook `useTasks` dan invalidate cache saat ada perubahan.
- [ ] **Gamifikasi** (F-14): tabel `user_stats` (xp, level), XP dari tugas selesai dan menit fokus, daftar achievement, notifikasi level naik.
- [ ] **Kolaborasi** (F-15): tabel `project_members`, ubah kebijakan RLS dari "pemilik saja" menjadi "pemilik atau anggota", assign tugas, komentar.
- [ ] **Template tugas / tugas berulang**.
- [ ] **Ekspor data** (CSV).

Setiap item di phase ini wajib diawali dengan menambah bagian di `PRD.md` (acceptance criteria) dan migrasi SQL di `supabase/migrations/`.