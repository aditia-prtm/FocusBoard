# Changelog

Semua perubahan penting pada proyek FocusBoard dicatat di file ini.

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
