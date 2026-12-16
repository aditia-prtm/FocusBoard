# AGENTS.md — Aturan untuk AI Agent Coding

> File ini dibaca **pertama kali** oleh AI agent (Claude Code, Cursor, Antigravity, Copilot, dll). Taruh di **root proyek**.
> Jika instruksi dari pengguna bertentangan dengan file ini, tanyakan dulu sebelum melanggar.

## 1. Konteks singkat

FocusBoard: web app produktivitas (Kanban per proyek + timer fokus + statistik).
Stack: **React + Vite (JavaScript, bukan TypeScript)**, Tailwind v4, Supabase (Auth + Postgres + RLS), TanStack Query.

## 2. Urutan membaca dokumen

Sebelum menulis kode, baca sesuai kebutuhan:

| Dokumen | Isi | Kapan dibaca |
|---------|-----|--------------|
| `docs/ROADMAP.md` | Phase dan tugas | **Selalu**, untuk tahu phase saat ini |
| `docs/PRD.md` | Perilaku produk, acceptance criteria | Saat mengerjakan fitur |
| `docs/ARCHITECTURE.md` | Struktur kode, konvensi, alur data | **Selalu** sebelum membuat file baru |
| `docs/DATABASE.md` | Skema, RLS, panduan migrasi | Saat menyentuh data atau tabel |
| `docs/UI_GUIDELINES.md` | Warna, komponen, pola UI | Saat membuat tampilan |
| `supabase/schema.sql` | Skema dasar (baseline) | Referensi struktur database |
| `supabase/migrations/` | Perubahan database setelah baseline | Saat ada perubahan skema |

## 3. Aturan umum

1. Kerjakan **satu phase per sesi**, sesuai urutan di `ROADMAP.md`. Jangan loncat phase.
2. Tulis kode **JavaScript** saja (`.jsx` / `.js`). Jangan ubah proyek ke TypeScript.
3. Ikuti alur data: `Component → Hook → api/*.js → supabase`. Component dan page **tidak boleh** memanggil `supabase` langsung.
4. Jangan menambah dependency di luar daftar di `ARCHITECTURE.md`. Jika perlu, jelaskan alasannya dan catat di tabel "Catatan keputusan".
5. Gunakan komponen di `components/ui/` yang sudah ada; jangan membuat duplikat.
6. Setiap aksi async harus punya state **loading**, **error** (toast), dan tampilan **kosong** bila list kosong.
7. Jangan menghapus atau menulis ulang file di luar cakupan tugas. Perubahan kecil dan terfokus lebih baik daripada refactor besar.
8. Jangan hardcode URL/key Supabase. Pakai `import.meta.env.VITE_*`.
9. **Jangan pernah** memakai `service_role` key di frontend.
10. Hapus `console.log` dan kode mati sebelum selesai.
11. Setelah selesai: jalankan `npm run build`, pastikan tanpa error, centang checklist phase di `ROADMAP.md`, lalu tambahkan ringkasan di `CHANGELOG.md`.
12. Jika ada ambiguitas, pilih opsi paling sederhana yang memenuhi acceptance criteria PRD, lalu **tulis asumsinya** di akhir laporan.

## 4. PROTOKOL PERUBAHAN DATABASE (wajib)

Agent **tidak bisa** menjalankan SQL di Supabase milik pengguna. Karena itu, setiap kali pengembangan membutuhkan perubahan database, agent **wajib membuat query SQL-nya** dan menyerahkannya ke pengguna untuk dijalankan.

### 4.1 Kapan protokol ini berlaku

Setiap kali kode baru membutuhkan salah satu dari ini:
- tabel baru, kolom baru, ubah/hapus kolom atau tabel
- constraint, index, enum/check baru
- trigger atau fungsi Postgres baru (termasuk fungsi untuk `supabase.rpc`)
- perubahan RLS policy
- perubahan Realtime publication

Jika kode memakai kolom/tabel/fungsi yang **belum ada** di `schema.sql` maupun `migrations/`, **berhenti dan jalankan protokol ini** sebelum melanjutkan.

### 4.2 Langkah-langkah

1. **Cek dulu** apakah yang dibutuhkan sudah ada di `supabase/schema.sql` dan `supabase/migrations/*.sql`. Jangan membuat duplikat.
2. **Buat file migrasi baru** di `supabase/migrations/` dengan nama:
   `YYYYMMDDHHMMSS_deskripsi_singkat.sql` (huruf kecil, underscore).
   Contoh: `20261217093000_add_tags_to_tasks.sql`.
3. Salin struktur dari `supabase/migrations/_TEMPLATE.sql`. Setiap file berisi bagian **UP** (perubahan) dan **DOWN** (cara membatalkan, sebagai komentar).
4. **Jangan mengedit `schema.sql`** dan **jangan mengedit migrasi lama** yang sudah dijalankan. Perubahan selalu berupa migrasi baru.
5. Update dokumentasi:
   - tambah baris di tabel *Riwayat migrasi* pada `docs/DATABASE.md`
   - jika tabel/kolom berubah, perbarui ringkasan model data di `docs/DATABASE.md` dan `docs/ARCHITECTURE.md` bagian 4
6. Update kode aplikasi (`api/*.js`, hook, komponen) agar memakai skema baru.
7. **Tampilkan SQL lengkap** di jawaban kepada pengguna dalam blok kode, lalu tulis instruksi persis ini:
   > Jalankan query di atas di **Supabase Dashboard → SQL Editor → New query → Run**, lalu beri tahu saya jika berhasil sebelum saya lanjut.
8. **Berhenti** dan tunggu konfirmasi pengguna bahwa migrasi sudah dijalankan sebelum mengerjakan bagian yang bergantung pada perubahan itu.

### 4.3 Aturan isi migrasi

- **Idempoten bila memungkinkan**: `create table if not exists`, `add column if not exists`, `create index if not exists`, `create or replace function`, `drop policy if exists` sebelum `create policy`.
- **RLS wajib** untuk setiap tabel baru:
  `alter table ... enable row level security;` + policy `to authenticated` berbasis `user_id = (select auth.uid())`.
- Tabel baru memakai pola kolom yang sama: `id uuid primary key default gen_random_uuid()`, `user_id uuid not null default auth.uid() references auth.users(id) on delete cascade`, `created_at timestamptz not null default now()`.
- Tambahkan `check` constraint untuk kolom bernilai terbatas (status, tipe, rentang angka).
- Tambahkan **index** untuk kolom yang dipakai di `where`, `join`, atau `order by` secara rutin.
- Kolom `not null` baru pada tabel yang sudah berisi data **harus** punya `default` atau diisi bertahap (tambah nullable → isi data → set not null).
- Fungsi `rpc` memakai `security invoker` (default) dan memfilter `auth.uid()`. Jangan memakai `security definer` kecuali ada alasan kuat yang ditulis di komentar.
- Satu file migrasi = satu tujuan perubahan. Bungkus dalam `begin; ... commit;` agar atomik.
- Tulis komentar singkat tentang **alasan** perubahan di bagian atas file.

### 4.4 Perubahan berbahaya (minta konfirmasi eksplisit dulu)

Jangan membuat migrasi untuk hal berikut **sebelum** pengguna menyetujui secara eksplisit di chat:
- `drop table`, `drop column`, `truncate`, atau `delete` massal
- mengubah tipe kolom yang berisi data
- melonggarkan atau menonaktifkan RLS (`disable row level security`, policy `using (true)`)
- memberi akses ke role `anon`

Untuk perubahan destruktif, sertakan juga **query backup/cek** (misal `select count(*)`) dan jelaskan dampaknya dalam bahasa sederhana.

### 4.5 Format laporan saat ada perubahan database

Akhiri jawaban dengan bagian ini:

```
## Perubahan Database
- File: supabase/migrations/<nama_file>.sql
- Ringkasan: <apa yang berubah dan kenapa>
- Dampak ke kode: <file yang diubah>
- Status: MENUNGGU pengguna menjalankan SQL di Supabase SQL Editor

<blok kode SQL lengkap>
```

## 5. Checklist sebelum menyatakan tugas selesai

- [ ] Sesuai acceptance criteria di `PRD.md` untuk fitur terkait
- [ ] `npm run build` berhasil tanpa error
- [ ] Tidak ada error merah di console browser
- [ ] State loading, kosong, dan error sudah ada
- [ ] Tidak ada secret/key di kode atau di commit
- [ ] Bila ada perubahan database: file migrasi dibuat, `DATABASE.md` diperbarui, SQL diserahkan ke pengguna
- [ ] `ROADMAP.md` dicentang dan `CHANGELOG.md` diperbarui
- [ ] Laporan akhir berisi: apa yang dikerjakan, file yang berubah, asumsi, dan langkah berikutnya

## 6. Gaya komunikasi dengan pengguna

- Gunakan bahasa Indonesia yang jelas.
- Pengguna sedang belajar: saat memperkenalkan konsep atau istilah baru, jelaskan singkat apa artinya dan kenapa dipakai.
- Beri tahu jika ada keputusan yang punya beberapa opsi, jelaskan pilihan Anda dan alasannya dalam 1–2 kalimat.