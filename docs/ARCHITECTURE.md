# ARCHITECTURE — FocusBoard

> Dokumen teknis untuk developer dan AI agent. Baca `PRD.md` untuk perilaku produk dan `ROADMAP.md` untuk urutan kerja.

## 1. Tech stack

| Kebutuhan | Pilihan | Catatan |
|-----------|---------|---------|
| Build tool | **Vite** | Template `react` (JavaScript, **bukan TypeScript**) |
| UI | **React 18/19** | Functional component + hooks saja |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | Dark mode via class `dark` |
| Routing | **react-router-dom** | Mode deklaratif (`BrowserRouter`) |
| Backend (BaaS) | **Supabase** | Auth + Postgres + RLS (+ Realtime opsional) |
| Client | **@supabase/supabase-js** | Satu instance di `src/lib/supabaseClient.js` |
| Server state | **@tanstack/react-query** | Cache, loading/error state, optimistic update |
| Drag and drop | **@dnd-kit/core**, **@dnd-kit/sortable**, **@dnd-kit/utilities** | |
| Grafik | **recharts** | |
| Ikon | **lucide-react** | |
| Tanggal | **date-fns** | |
| Toast | **react-hot-toast** | |
| Deploy | **Vercel** (atau Netlify) | Set env var di dashboard |

Dilarang menambah library baru di luar daftar ini tanpa alasan jelas yang dicatat di bagian "Catatan keputusan" paling bawah dokumen ini.

## 2. Gambaran arsitektur

```
┌────────────────────────── Browser (React + Vite) ──────────────────────────┐
│                                                                            │
│  Pages ──► Components ──► Hooks (TanStack Query) ──► api/*.js ──┐          │
│     ▲                         │                                 │          │
│     │                  Context (Auth, Theme, FocusTimer)        │          │
│     └─────────────────────────┘                                 ▼          │
│                                                     lib/supabaseClient.js  │
└─────────────────────────────────────────────────────────────────┬──────────┘
                                                                  │ HTTPS (anon key + JWT user)
┌─────────────────────────────── Supabase ───────────────────────▼──────────┐
│  Auth (JWT)  │  PostgREST (API otomatis dari tabel)  │  Postgres + RLS     │
└────────────────────────────────────────────────────────────────────────────┘
```

Aturan alur data (satu arah, jangan dilanggar):

1. **Page/Component** tidak boleh memanggil `supabase` langsung.
2. Component memakai **hook** (`useTasks`, `useProjects`, dst).
3. Hook memanggil fungsi di **`src/api/*.js`**.
4. Fungsi `api` adalah satu-satunya tempat yang memanggil `supabase`.

## 3. Struktur folder

```
focusboard/
├── AGENTS.md                  # aturan untuk AI agent (baca pertama)
├── CHANGELOG.md
├── README.md
├── docs/                      # PRD, ARCHITECTURE, ROADMAP, DATABASE, UI_GUIDELINES
├── supabase/
│   ├── schema.sql             # skema baseline + RLS + fungsi statistik
│   └── migrations/            # perubahan database setelah baseline
│       └── _TEMPLATE.sql
├── src/
│   ├── main.jsx               # entry: Provider (QueryClient, Auth, Theme, Router)
│   ├── App.jsx                # definisi route
│   ├── index.css              # import tailwind + custom-variant dark
│   ├── lib/
│   │   ├── supabaseClient.js
│   │   └── queryClient.js
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── FocusTimerContext.jsx
│   ├── api/
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   ├── subtasks.js
│   │   ├── focusSessions.js
│   │   └── stats.js
│   ├── hooks/
│   │   ├── useProjects.js
│   │   ├── useTasks.js
│   │   ├── useSubtasks.js
│   │   ├── useFocusSessions.js
│   │   └── useStats.js
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectBoardPage.jsx
│   │   ├── StatsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── components/
│   │   ├── layout/            # AppLayout, Sidebar, ProtectedRoute
│   │   ├── kanban/            # KanbanBoard, KanbanColumn, TaskCard
│   │   ├── tasks/             # TaskModal, SubtaskList, PriorityBadge, DueBadge
│   │   ├── projects/          # ProjectCard, ProjectFormModal
│   │   ├── focus/             # FocusButton, FocusBar
│   │   ├── stats/             # FocusChart, ProjectFocusChart, StatCard
│   │   └── ui/                # Button, Input, Modal, Spinner, EmptyState, ConfirmDialog
│   └── utils/
│       ├── position.js        # hitung posisi kartu (fractional indexing)
│       ├── dates.js           # helper tanggal (zona Asia/Jakarta)
│       └── constants.js       # STATUS, PRIORITY, PROJECT_COLORS, default timer
├── .env.example
└── package.json
```

## 4. Model data

Skema lengkap ada di `supabase/schema.sql`. Ringkasan:

| Tabel | Kolom penting | Relasi |
|-------|---------------|--------|
| `projects` | id, user_id, name, description, color, is_archived | user_id → auth.users |
| `tasks` | id, user_id, project_id, title, description, status, priority, due_date, position, completed_at | project_id → projects (cascade) |
| `subtasks` | id, user_id, task_id, title, is_done, position | task_id → tasks (cascade) |
| `focus_sessions` | id, user_id, task_id, duration_minutes, started_at | task_id → tasks (cascade) |
| `user_settings` | user_id, focus_minutes, break_minutes | user_id → auth.users |
| `profiles` | user_id, full_name, role_title, bio, daily_goal_minutes, avatar_color | user_id → auth.users |

Konvensi:
- Kolom database memakai **snake_case**. Di JavaScript, objek dari Supabase dipakai apa adanya (snake_case) agar tidak perlu mapping.
- `user_id` terisi otomatis dari `auth.uid()` lewat default kolom, jadi **frontend tidak perlu mengirim `user_id`** saat insert.
- Semua tabel punya RLS: `user_id = auth.uid()`.

## 5. State management

| Jenis state | Alat |
|-------------|------|
| Data dari server (proyek, tugas, dst) | TanStack Query |
| Sesi login | `AuthContext` (listener `onAuthStateChange`) |
| Tema | `ThemeContext` (simpan di `localStorage`, class `dark` di `<html>`) |
| Timer fokus aktif | `FocusTimerContext` |
| State UI lokal (modal terbuka, input form) | `useState` di component |

### Query keys (wajib konsisten)

```js
['projects']                      // daftar proyek
['tasks', projectId]              // tugas satu proyek
['tasks', 'dashboard']            // tugas untuk dashboard
['subtasks', taskId]
['stats', 'daily-focus', days]
['stats', 'by-project', days]
['stats', 'streak']
['settings']
```

Setelah mutasi, invalidate key yang terkait. Setelah sesi fokus tersimpan, invalidate semua key `['stats', ...]`.

## 6. Konvensi lapisan `api/`

- Setiap fungsi `async`, mengembalikan **data** langsung, dan **melempar error** jika `error` dari Supabase tidak null.
- Pola standar:

```js
export async function listProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_archived', false)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}
```

- Tidak ada JSX atau React di folder `api/`.
- Statistik memakai fungsi Postgres lewat `supabase.rpc('get_daily_focus', { p_days: 7, p_tz: 'Asia/Jakarta' })`.

## 7. Kanban dan pengurutan (penting)

**Masalah**: jika urutan disimpan sebagai 1, 2, 3, memindahkan satu kartu memaksa update banyak baris.

**Solusi: fractional indexing sederhana.** Kolom `tasks.position` bertipe `double precision`.

`src/utils/position.js`:

```js
const STEP = 1000

// prev = posisi kartu di atas, next = posisi kartu di bawah (boleh undefined)
export function calcPosition(prev, next) {
  if (prev == null && next == null) return STEP
  if (prev == null) return next / 2
  if (next == null) return prev + STEP
  return (prev + next) / 2
}
```

Alur drag and drop:
1. `onDragEnd` menentukan kolom tujuan dan indeks tujuan.
2. Ambil `prev` dan `next` dari kartu tetangga di kolom tujuan.
3. Hitung `position` baru dengan `calcPosition`.
4. Panggil mutasi `moveTask({ id, status, position })` dengan **optimistic update**:
   - `onMutate`: batalkan query berjalan, simpan snapshot cache, ubah cache.
   - `onError`: kembalikan snapshot, tampilkan toast error.
   - `onSettled`: invalidate `['tasks', projectId]`.
5. Hanya satu baris yang di-update per drag.

Urutan tampil: filter per `status`, lalu `order by position asc`.

## 8. Timer fokus

Desain **berbasis timestamp**, bukan menghitung mundur dengan `setInterval(-1)`, supaya akurat saat tab di background.

State di `FocusTimerContext`:

```js
{
  taskId, taskTitle,
  mode: 'focus' | 'break',
  startedAt,         // ms epoch saat mulai
  durationSec,       // total durasi mode ini
  status: 'idle' | 'running'
}
```

- Sisa waktu = `durationSec - (Date.now() - startedAt) / 1000`, dihitung ulang tiap 1 detik lewat `setInterval` yang hanya memicu render ulang.
- State disimpan ke `localStorage` (key `focusboard.timer`) setiap berubah dan dibaca saat aplikasi dibuka, sehingga timer lanjut setelah refresh.
- **Selesai**: jika sisa waktu ≤ 0 pada mode `focus`, simpan sesi (`duration_minutes = durasi penuh`), lalu pindah ke `break`.
- **Stop manual**: hitung menit terlewat; jika ≥ 1, simpan sesi dengan durasi tersebut (dibulatkan ke bawah); jika < 1, buang.
- Hanya satu timer aktif; memulai timer baru saat ada yang aktif harus lewat konfirmasi.
- `FocusBar` ditampilkan di `AppLayout` agar terlihat di semua halaman.

## 9. Autentikasi dan routing

- `AuthContext` menyediakan `{ user, session, loading, signIn, signUp, signOut }`.
- Saat start: `supabase.auth.getSession()`, lalu pasang `onAuthStateChange`.
- `ProtectedRoute`: jika `loading` tampilkan spinner; jika tidak ada `user` redirect ke `/login`.
- Halaman `/login` dan `/register` redirect ke `/` jika sudah login.
- Saat `signOut`, panggil `queryClient.clear()` agar cache pengguna lama tidak bocor.

## 10. Keamanan

- `.env` berisi hanya:
  ```
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...
  ```
  `.env` masuk `.gitignore`; commit hanya `.env.example`.
- **Jangan pernah** memakai atau menulis `service_role` key di kode frontend.
- Keamanan data ditegakkan oleh **RLS**, bukan oleh filter di frontend. Anon key memang terlihat publik; RLS yang membuatnya aman.
- Semua tabel harus `enable row level security`. Tabel baru tanpa policy = tidak bisa diakses (aman secara default).
- Validasi input di frontend (UX) dan di database (`check` constraint) sebagai pertahanan terakhir.

## 11. Konvensi kode

- **JavaScript (`.jsx` untuk file ber-JSX, `.js` untuk lainnya)**, tanpa TypeScript.
- Functional component dan hooks; tidak ada class component.
- Satu component per file; nama file = nama component (`TaskCard.jsx`).
- Hook diawali `use`. Nama fungsi `api` berbentuk kata kerja (`listTasks`, `createTask`, `moveTask`).
- Styling hanya dengan Tailwind utility; hindari file CSS tambahan selain `index.css`.
- Tidak ada `console.log` tersisa di kode final.
- Semua aksi async yang gagal harus menampilkan toast error; semua list punya state loading dan empty.
- Komentar singkat berbahasa Indonesia atau Inggris, konsisten dalam satu file.
- Komponen UI umum diletakkan di `components/ui/` dan dipakai ulang, bukan ditulis ulang.

## 12. Dark mode

Di `src/index.css`:

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

`ThemeContext` menambah/menghapus class `dark` pada `document.documentElement`. Default mengikuti `prefers-color-scheme`, lalu pilihan pengguna disimpan di `localStorage`.

## 13. Deploy

1. Push ke GitHub.
2. Import di Vercel, framework preset Vite.
3. Isi env var `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
4. Di Supabase → Authentication → URL Configuration: tambahkan URL Vercel ke **Site URL** dan **Redirect URLs**.
5. Tambahkan `vercel.json` berisi rewrite ke `/index.html` agar route SPA tidak 404 saat refresh.

## 14. Aturan khusus untuk AI Agent

> Aturan lengkap ada di **`AGENTS.md`** (root proyek), termasuk **protokol perubahan database**: setiap perubahan skema wajib berupa file migrasi baru di `supabase/migrations/` dan SQL-nya diserahkan ke pengguna untuk dijalankan di SQL Editor. Ringkasan di bawah hanya pengingat.

1. Kerjakan **satu phase** dari `ROADMAP.md` per sesi; jangan loncat phase.
2. Sebelum menulis kode, baca `PRD.md` bagian fitur terkait dan bagian arsitektur ini.
3. Jangan mengubah `supabase/schema.sql` tanpa menjelaskan alasannya; setiap perubahan skema ditulis sebagai file migrasi baru di `supabase/migrations/` dengan tanggal di nama file.
4. Jangan menambah dependency di luar daftar tanpa mencatatnya di bawah.
5. Setelah selesai satu phase: jalankan `npm run build`, cek tidak ada error/warning, lalu centang checklist phase di `ROADMAP.md`.
6. Jika ada ambiguitas, pilih opsi paling sederhana yang memenuhi acceptance criteria di PRD, dan catat asumsinya di bagian bawah.

## 15. Catatan keputusan

| Tanggal | Keputusan | Alasan |
|---------|-----------|--------|
| 2026-12-16 | `/` menampilkan `LandingPage` saat belum login, dan `DashboardPage` saat sudah login | Sesuai permintaan pengguna agar aplikasi punya landing page tanpa mengubah rute aplikasi setelah login |
| 2026-12-16 | Menggunakan `VITE_SUPABASE_PUBLISHABLE_KEY` di `.env` dan `.env.example` (dengan fallback `VITE_SUPABASE_ANON_KEY` di `supabaseClient.js`) | Proyek Supabase pengguna memakai format Publishable Key (`sb_publishable_...`) |
| 2026-12-19 | Menambahkan `framer-motion` di `package.json` | Permintaan pengguna untuk animasi interaktif, transisi halaman, dan efek parallax di Landing Page |
| 2026-12-19 | Menghapus toggle light/dark mode (`ThemeContext.jsx`) dan menyatukan seluruh aplikasi ke palet Deep Indigo Twilight | Permintaan pengguna agar seluruh aplikasi menggunakan satu tema default selaras dengan hero landing page |
| 2026-12-20 | Menambahkan tabel `public.profiles` dan halaman `ProfilePage.jsx` (`/profile`) | Permintaan pengguna untuk halaman profil (informasi user, target fokus harian, warna avatar, dan ringkasan pengaturan) |