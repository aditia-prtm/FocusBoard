# Changelog

Semua perubahan penting pada proyek FocusBoard dicatat di file ini.

## [2026-12-20] - Redesain Auth, Dashboard, & Halaman Profil
### Added
- Halaman baru `ProfilePage.jsx` (`/profile`), `src/api/profile.js`, dan `src/hooks/useProfile.js` untuk mengelola informasi profil pengguna (nama tampilan, peran/jurusan, bio, target fokus harian, warna avatar) dan ringkasan keamanan akun.
- Migrasi SQL `supabase/migrations/20261220102500_create_profiles_table.sql` untuk tabel `public.profiles` beserta trigger `updated_at`, RLS owner-only, dan `GRANT` ke role `authenticated`.
- Komponen `AuthLayout.jsx` untuk halaman Login dan Register yang terpusat dan selaras dengan tema landing page.

### Changed
- Redesain `DashboardPage.jsx`, `StatCard.jsx`, `Sidebar.jsx`, `AppLayout.jsx`, `MobileBottomNav.jsx`, dan `FocusBar.jsx` mengikuti referensi `DASHBOARD REFERENCE` (desktop & mobile), lengkap dengan daftar proyek aktif di sidebar, widget timer sidebar, dan tombol Play langsung di kartu tugas Doing.
- Menyelaraskan tampilan `ProjectsPage.jsx`, `ProjectCard.jsx`, `KanbanColumn.jsx`, `TaskCard.jsx`, `StatsPage.jsx`, `FocusChart.jsx`, `ProjectFocusChart.jsx`, dan `SettingsPage.jsx` ke palet `#0d0824` / `#120a35` / `#1a1150`.
- Mengganti font utama menjadi `Plus Jakarta Sans`, menghapus seluruh `font-mono`, memperbarui favicon/brand logo dari `public/`, menambahkan toggle lihat/sembunyikan kata sandi di `Input.jsx`, serta meningkatkan guard sesi & pesan error di `AuthContext.jsx`, `supabaseClient.js`, `useTasks.js`, dan `useStats.js`.

## [2026-12-19] - Pembaruan Landing Page Interaktif
### Added
- Memasang `framer-motion` (dicatat di `docs/ARCHITECTURE.md` bagian Catatan keputusan).
- Membuat `src/components/landing/HeroScene.jsx` dengan latar langit malam indigo, bukit parallax scroll, demo timer Pomodoro & mini-Kanban interaktif, serta karakter FocusBuddy yang merespons aksi pengguna.
- Membuat `src/components/landing/WorkflowShowcase.jsx` untuk pemilih langkah interaktif (`#cara-kerja`) dan `src/components/landing/FaqSection.jsx` (`#faq`) dengan akordeon keyboard-friendly.

### Changed
- Memperbarui `src/pages/LandingPage.jsx` dengan `MotionConfig reducedMotion="user"`, navbar responsif dengan drawer mobile, seksi fitur variatif, serta menyatukan seluruh landing page dan aplikasi (Dashboard, Proyek, Kanban, Statistik, Pengaturan, Auth, dan UI kit) ke palet tunggal Deep Indigo Twilight (`#0f072e` / `#1b0e52` / `#f5c542`) tanpa toggle light/dark mode (`ThemeContext.jsx` dihapus).

## [Phase 0] - 2026-12-16
### Added
- Memasang seluruh dependency utama sesuai `ARCHITECTURE.md` (`@supabase/supabase-js`, `@tanstack/react-query`, `react-router-dom`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `recharts`, `lucide-react`, `date-fns`, `react-hot-toast`).
- Membuat struktur folder lengkap di `src/` (`lib`, `contexts`, `api`, `hooks`, `pages`, `components/*`, `utils`).
- Mengonfigurasi Tailwind CSS v4 dengan `@custom-variant dark` di `src/index.css`.
- Membuat `src/lib/supabaseClient.js` dan `src/lib/queryClient.js`.
- Membuat `src/utils/constants.js` berisi `STATUS`, `PRIORITY`, `PROJECT_COLORS`, `DEFAULT_FOCUS_MIN`, `DEFAULT_BREAK_MIN`, dan `TIMEZONE`.
- Membungkus aplikasi di `src/main.jsx` dengan `QueryClientProvider`, `BrowserRouter`, dan `<Toaster />`.

### Changed
- Membersihkan template bawaan (`src/App.css`, folder kosong `src/assets`), memperbarui `src/App.jsx`, `index.html`, dan `.env.example`.

## [Phase 1] - 2026-12-16
### Added
- Komponen UI dasar di `src/components/ui/`: `Button.jsx`, `Input.jsx`, dan `Spinner.jsx`.
- `AuthContext.jsx` dengan `getSession()`, `onAuthStateChange()`, `signIn`, `signUp`, dan `signOut` (memanggil `queryClient.clear()`).
- `ProtectedRoute.jsx` dan `PublicOnlyRoute` untuk membatasi akses halaman privat dan publik.
- `LandingPage.jsx` di `/` (hero, ringkasan 3 fitur utama, dan CTA Masuk/Daftar) ketika pengguna belum login.
- `LoginPage.jsx`, `RegisterPage.jsx`, `DashboardPage.jsx` (placeholder), `NotFoundPage.jsx`, serta helper validasi di `src/utils/auth.js`.

### Changed
- Memperbarui `src/main.jsx` (membungkus dengan `AuthProvider`) dan `src/App.jsx` (routing `/`, `/login`, `/register`, `/dashboard`, `*`).
- Menyesuaikan `docs/PRD.md` dan `docs/ARCHITECTURE.md` untuk rute `LandingPage` di `/`.

## [Phase 2] - 2026-12-16
### Added
- Komponen UI: `Modal.jsx` (tutup dengan Esc/backdrop/X), `ConfirmDialog.jsx`, dan `EmptyState.jsx`.
- Layout utama: `Sidebar.jsx` (navigasi Dashboard, Proyek, Statistik, Pengaturan + tombol Keluar) dan `AppLayout.jsx` (sidebar tetap di desktop, drawer buka-tutup di mobile).
- Lapisan data proyek: `src/api/projects.js` (`listProjects`, `createProject`, `updateProject`, `deleteProject`) dan `src/hooks/useProjects.js` (TanStack Query + toast feedback).
- Fitur manajemen proyek: `ProjectCard.jsx`, `ProjectFormModal.jsx` (buat & edit dengan pilihan warna preset), dan `ProjectsPage.jsx` (grid proyek, toggle arsip, state loading/kosong/error, konfirmasi hapus).

### Changed
- Memperbarui `src/App.jsx` dan `src/pages/DashboardPage.jsx` agar halaman terautentikasi memakai `AppLayout`.

## [Phase 3] - 2026-12-16
### Added
- `src/utils/position.js` (`calcPosition`) untuk *fractional indexing* urutan tugas.
- `src/api/tasks.js` (`listTasks`, `createTask`, `updateTask`, `deleteTask`) dan `src/hooks/useTasks.js` (`useTasks`, `useCreateTask`, `useUpdateTask`, `useDeleteTask`) dengan query key `['tasks', projectId]`.
- `getProject` di `src/api/projects.js` dan `useProject` di `src/hooks/useProjects.js`.
- `src/components/tasks/TaskModal.jsx` untuk edit judul/deskripsi dan hapus tugas dengan `ConfirmDialog`.
- `src/pages/ProjectBoardPage.jsx` dengan form tambah tugas cepat, daftar tugas vertikal, serta state loading, kosong, dan error.

### Changed
- Menghubungkan `/projects/:projectId` di `src/App.jsx` ke `ProjectBoardPage`.

## [Phase 4] - 2026-12-16
### Added
- Komponen Kanban di `src/components/kanban/`: `TaskCard.jsx`, `KanbanColumn.jsx`, dan `KanbanBoard.jsx` dengan `@dnd-kit` (`DndContext`, `SortableContext`, `DragOverlay`, `PointerSensor` dengan `distance: 5`, dan `TouchSensor`).
- `useMoveTask` di `src/hooks/useTasks.js` dengan **optimistic update** dan rollback otomatis jika mutasi gagal.

### Changed
- Memperbarui `src/pages/ProjectBoardPage.jsx` dari tampilan daftar vertikal menjadi papan Kanban 3 kolom (`To Do`, `Doing`, `Done`) dengan scroll horizontal di layar kecil.

## [Phase 5] - 2026-12-16
### Added
- `src/utils/dates.js` (`todayInTimezone`, `isOverdue`, `isDueToday`, `formatDue`) dengan zona waktu acuan `Asia/Jakarta`.
- `src/api/subtasks.js` dan `src/hooks/useSubtasks.js` (list, tambah, centang, hapus subtugas).
- `PriorityBadge.jsx`, `DueBadge.jsx`, dan `SubtaskList.jsx` di `src/components/tasks/`.

### Changed
- `src/api/tasks.js` (`listTasks`) mengambil `*, subtasks(id, is_done)` untuk progres kartu.
- `TaskModal.jsx` dilengkapi pilihan prioritas, input tanggal deadline, dan `SubtaskList`.
- `TaskCard.jsx` menampilkan badge prioritas, badge deadline/terlambat, dan progres subtugas (`selesai/total`).
- `ProjectBoardPage.jsx` dilengkapi bar filter sisi klien (pencarian judul dan filter prioritas).

## [Phase 6] - 2026-12-16
### Added
- `src/api/focusSessions.js`, `src/hooks/useFocusSessions.js`, `src/api/settings.js`, dan `src/hooks/useSettings.js`.
- `src/contexts/FocusTimerContext.jsx` berbasis timestamp + sinkronisasi `localStorage` (`focusboard.timer`), satu timer aktif, notifikasi toast, perubahan `document.title`, dan bunyi beep opsional.
- `src/components/focus/FocusButton.jsx` dan `src/components/focus/FocusBar.jsx`.
- `src/pages/SettingsPage.jsx` untuk mengatur durasi fokus (1–180 menit) dan istirahat (1–60 menit).

### Changed
- Membungkus aplikasi dengan `FocusTimerProvider` di `src/main.jsx`.
- Memasang `FocusBar` di `AppLayout.jsx`, `FocusButton` di `TaskModal.jsx`, dan menghubungkan `/settings` ke `SettingsPage.jsx` di `src/App.jsx`.

## [Phase 7] - 2026-12-16
### Added
- `src/api/stats.js` (`getDailyFocus`, `getFocusByProject`, `getCompletedCount`, `getStreak`) menggunakan `supabase.rpc` dengan `p_tz: 'Asia/Jakarta'`.
- `src/hooks/useStats.js` (`useDailyFocus`, `useFocusByProject`, `useCompletedCount`, `useStreak`).
- `listDashboardTasks` di `src/api/tasks.js` dan `useDashboardTasks` di `src/hooks/useTasks.js`.
- Komponen statistik di `src/components/stats/`: `StatCard.jsx`, `FocusChart.jsx` (BarChart Recharts), dan `ProjectFocusChart.jsx` (PieChart/donut Recharts sesuai warna proyek).
- `src/pages/StatsPage.jsx` beserta state kosong *"Mulai sesi fokus pertamamu"*.

### Changed
- Melengkapi `src/pages/DashboardPage.jsx` dengan sapaan, 4 `StatCard`, dan daftar 5 tugas berstatus `Doing`.
- Memperbarui mutasi tugas di `src/hooks/useTasks.js` untuk ikut me-invalidate `['tasks', 'dashboard']` dan `['stats']`.
- Menghubungkan `/stats` di `src/App.jsx` ke `StatsPage.jsx` dan menghapus `PhasePlaceholderPage`.

## [Phase 8] - 2026-12-16
### Added
- `src/contexts/ThemeContext.jsx` untuk manajemen mode terang/gelap (mengikuti preferensi sistem dan tersimpan di `localStorage`).
- `vercel.json` dengan rewrite SPA ke `/index.html` untuk deployment Vercel.

### Changed
- Menambahkan tombol ganti tema di `Sidebar.jsx`, `SettingsPage.jsx`, dan `LandingPage.jsx`, serta membungkus aplikasi dengan `ThemeProvider` di `src/main.jsx`.
- Memperbarui `README.md` dengan dokumentasi lengkap fitur, tech stack, cara menjalankan lokal, dan panduan deploy ke Vercel.
