# PRD — FocusBoard

> Dokumen ini adalah sumber kebenaran untuk **apa** yang dibangun. Untuk **bagaimana**, lihat `ARCHITECTURE.md`. Untuk **urutan kerja**, lihat `ROADMAP.md`.
> Jika ada konflik antar dokumen: PRD menang untuk perilaku produk, ARCHITECTURE menang untuk keputusan teknis.

## 1. Ringkasan

FocusBoard adalah aplikasi web produktivitas yang menggabungkan **to-do list berbasis proyek (Kanban)**, **timer fokus (Pomodoro) per tugas**, dan **dashboard statistik** (waktu fokus, tugas selesai, streak harian). Data disimpan di Supabase sehingga bisa diakses dari perangkat mana pun setelah login.

## 2. Masalah yang diselesaikan

- To-do list biasa hanya mencatat, tidak membantu pengguna **mulai** dan **konsisten** mengerjakan.
- Tugas kuliah dan project tercampur dalam satu daftar, sulit dilihat per proyek.
- Pengguna tidak tahu berapa waktu yang sebenarnya dihabiskan per tugas atau proyek.

## 3. Tujuan dan non-tujuan

**Tujuan (MVP)**
1. Pengguna bisa mengelola proyek dan tugas dengan tampilan Kanban (drag and drop).
2. Pengguna bisa menjalankan timer fokus pada sebuah tugas dan waktunya tercatat otomatis.
3. Pengguna bisa melihat statistik mingguan dan streak.
4. Data aman: tiap pengguna hanya bisa mengakses datanya sendiri.

**Non-tujuan (tidak dikerjakan di MVP)**
- Kolaborasi multi-user dan assign tugas.
- Notifikasi push / email.
- Aplikasi mobile native.
- Fitur AI.
- Gamifikasi XP dan level (hanya streak yang masuk MVP).

## 4. Target pengguna

Mahasiswa dan pembuat project pribadi yang mengelola beberapa tugas/proyek sekaligus dan ingin tahu ke mana waktunya habis. Satu persona utama: **mahasiswa dengan 3–6 proyek aktif**.

## 5. Fitur

Prioritas: **P0** = wajib MVP, **P1** = sebaiknya ada, **P2** = setelah MVP.

| ID | Fitur | Prioritas |
|----|-------|-----------|
| F-01 | Register, login, logout (email + password) | P0 |
| F-02 | CRUD proyek (nama, warna, deskripsi, arsip) | P0 |
| F-03 | CRUD tugas dalam proyek | P0 |
| F-04 | Papan Kanban 3 kolom (To Do, Doing, Done) + drag and drop | P0 |
| F-05 | Prioritas tugas (low, medium, high) | P0 |
| F-06 | Deadline tugas + penanda terlambat | P0 |
| F-07 | Subtugas (checklist) | P1 |
| F-08 | Timer fokus per tugas (Pomodoro) | P0 |
| F-09 | Dashboard (tugas hari ini, waktu fokus hari ini, streak) | P0 |
| F-10 | Halaman statistik (grafik waktu fokus 7 hari, tugas selesai, fokus per proyek) | P1 |
| F-11 | Dark mode | P1 |
| F-12 | Filter dan pencarian tugas (prioritas, teks) | P1 |
| F-13 | Realtime sync antar tab/perangkat | P2 |
| F-14 | Gamifikasi XP, level, achievement | P2 |
| F-15 | Kolaborasi proyek | P2 |

### Acceptance criteria per fitur

**F-01 Auth**
- Pengguna baru bisa register dengan email + password (min. 6 karakter) dan langsung masuk ke Dashboard.
- Login salah menampilkan pesan error yang jelas.
- Halaman yang butuh login otomatis redirect ke `/login` jika belum login.
- Sesi tetap ada setelah refresh halaman.

**F-02 Proyek**
- Bisa membuat proyek dengan nama (wajib, maks. 100 karakter), warna (pilihan preset), deskripsi (opsional).
- Bisa mengubah, mengarsipkan, dan menghapus proyek. Hapus meminta konfirmasi dan ikut menghapus semua tugasnya.
- Proyek arsip tidak tampil di daftar utama, tapi bisa ditampilkan lewat toggle.

**F-03 Tugas**
- Tugas punya: judul (wajib), deskripsi, status, prioritas, deadline (opsional).
- Tugas baru masuk kolom To Do, di posisi paling bawah.
- Bisa edit lewat modal detail dan hapus dengan konfirmasi.

**F-04 Kanban**
- Kartu bisa dipindah antar kolom dan diurutkan ulang dalam kolom.
- Perubahan tampil instan (optimistic update); jika gagal tersimpan, kartu kembali ke posisi semula dan muncul pesan error.
- Posisi tersimpan: setelah refresh, urutan sama.
- Memindahkan ke Done mengisi `completed_at`; memindahkan keluar dari Done mengosongkannya.

**F-05 / F-06 Prioritas dan deadline**
- Kartu menampilkan badge prioritas berwarna dan tanggal deadline.
- Tugas dengan deadline lewat dan status bukan Done ditandai **Terlambat** (merah).

**F-07 Subtugas**
- Di modal tugas, bisa tambah, centang, hapus subtugas.
- Kartu menampilkan progres, misal `2/5`.

**F-08 Timer fokus**
- Tombol **Mulai Fokus** di modal tugas. Default 25 menit fokus, 5 menit istirahat; durasi bisa diubah di pengaturan.
- Hanya satu timer aktif pada satu waktu.
- Timer tetap akurat walau tab di background dan tetap jalan setelah refresh.
- Saat sesi fokus selesai (atau dihentikan manual setelah minimal 1 menit), durasi tersimpan ke `focus_sessions`.
- Sesi kurang dari 1 menit tidak disimpan.
- Status timer aktif terlihat di bar kecil di semua halaman.

**F-09 Dashboard**
- Menampilkan: sapaan, jumlah tugas deadline hari ini, tugas terlambat, total fokus hari ini, streak, dan 5 tugas berstatus Doing.

**F-10 Statistik**
- Grafik batang waktu fokus 7 hari terakhir.
- Total tugas selesai minggu ini.
- Pembagian waktu fokus per proyek (7 hari terakhir).

## 6. Aturan bisnis

1. Status tugas hanya: `todo`, `doing`, `done`.
2. Prioritas hanya: `low`, `medium`, `high` (default `medium`).
3. Tugas **terlambat** = `due_date < hari ini` **dan** `status != 'done'`.
4. **Streak** = jumlah hari berturut-turut (sampai hari ini, atau sampai kemarin jika hari ini belum ada aktivitas) yang punya minimal satu aktivitas: sesi fokus tersimpan **atau** tugas diselesaikan.
5. Zona waktu acuan: `Asia/Jakarta`. Semua perhitungan "hari" memakai zona ini.
6. Satu pengguna hanya bisa melihat dan mengubah data miliknya (ditegakkan oleh RLS di database).
7. Menghapus proyek menghapus tugas, subtugas, dan sesi fokus terkait.

## 7. Daftar halaman

| Route | Halaman | Akses |
|-------|---------|-------|
| `/login` | Login | Publik |
| `/register` | Register | Publik |
| `/` | Landing Page (publik) / Dashboard (login) | Publik saat belum login; Dashboard saat login |
| `/projects` | Daftar proyek | Login |
| `/projects/:projectId` | Papan Kanban proyek | Login |
| `/stats` | Statistik | Login |
| `/settings` | Pengaturan (durasi timer, tema, logout) | Login |
| `*` | 404 | Publik |

## 8. Non-functional requirements

- **Responsif**: nyaman di layar ≥ 360px. Kanban bisa di-scroll horizontal di mobile.
- **Performa**: halaman utama tampil < 2 detik pada koneksi normal.
- **Keamanan**: RLS aktif di semua tabel; hanya `anon key` yang dipakai di frontend.
- **UX state**: setiap halaman punya state loading, kosong, dan error.
- **Aksesibilitas dasar**: tombol punya label, kontras cukup, bisa dipakai keyboard untuk aksi utama.

## 9. Metrik keberhasilan (untuk portofolio)

- Seluruh fitur P0 berjalan tanpa error di versi deploy.
- Bisa didemokan dalam < 3 menit: register, buat proyek, tambah tugas, drag, fokus, lihat statistik.
- README berisi screenshot dan tautan demo.

## 10. Istilah

- **Kanban**: papan tugas berkolom status.
- **Pomodoro**: teknik kerja dengan sesi fokus pendek (umumnya 25 menit) diselingi istirahat.
- **RLS (Row Level Security)**: aturan di database yang membatasi baris mana yang boleh diakses tiap pengguna.
- **Optimistic update**: UI diperbarui dulu sebelum server menjawab, lalu dikembalikan jika gagal.