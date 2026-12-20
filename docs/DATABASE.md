# DATABASE — FocusBoard

> Dokumentasi database Supabase (PostgreSQL). Skema dasar ada di `supabase/schema.sql`; perubahan setelahnya ada di `supabase/migrations/`.
> Aturan perubahan database untuk AI Agent ada di `AGENTS.md` bagian 4.

## 1. Cara kerja versi database

- `schema.sql` = **baseline** (kondisi awal, dijalankan sekali di Phase 0). Jangan diedit setelah dijalankan.
- Setiap perubahan berikutnya = **file migrasi baru** di `supabase/migrations/`, dijalankan manual di SQL Editor.
- Urutan jalan = urutan nama file (timestamp). Catat setiap migrasi di tabel **Riwayat migrasi** di bawah.

## 2. Diagram relasi

```
auth.users (bawaan Supabase)
   │ 1
   ├──────────────< projects ──────────────< tasks ──────────< subtasks
   │                (cascade)        1   N   │  (cascade)
   │                                         └─────────────< focus_sessions
   └──────────────< user_settings (1 baris per user)
```

Semua tabel punya `user_id` → `auth.users(id)` dengan `on delete cascade`.

## 3. Tabel

### projects
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | uuid PK | default `gen_random_uuid()` |
| user_id | uuid | default `auth.uid()` |
| name | text | 1–100 karakter |
| description | text | opsional |
| color | text | kode hex, default `#6366f1` |
| is_archived | boolean | default false |
| created_at, updated_at | timestamptz | `updated_at` diisi trigger |

### tasks
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | uuid PK | |
| user_id | uuid | default `auth.uid()` |
| project_id | uuid FK | → projects, cascade |
| title | text | 1–200 karakter |
| description | text | opsional |
| status | text | `todo` / `doing` / `done` |
| priority | text | `low` / `medium` / `high` |
| due_date | date | opsional |
| position | double precision | urutan kartu di kolom (fractional indexing) |
| completed_at | timestamptz | **diisi trigger**, jangan dikirim dari frontend |
| created_at, updated_at | timestamptz | |

### subtasks
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | uuid PK | |
| user_id | uuid | |
| task_id | uuid FK | → tasks, cascade |
| title | text | 1–200 karakter |
| is_done | boolean | default false |
| position | double precision | |
| created_at | timestamptz | |

### focus_sessions
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | uuid PK | |
| user_id | uuid | |
| task_id | uuid FK | → tasks, cascade |
| duration_minutes | integer | 1–240 |
| started_at | timestamptz | kapan sesi dimulai |
| created_at | timestamptz | |

### user_settings
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| user_id | uuid PK | satu baris per pengguna (pakai upsert) |
| focus_minutes | integer | 1–180, default 25 |
| break_minutes | integer | 1–60, default 5 |
| updated_at | timestamptz | |

### profiles
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| user_id | uuid PK | satu baris per pengguna (pakai upsert) |
| full_name | text | opsional, maks. 100 karakter |
| role_title | text | opsional, maks. 80 karakter |
| bio | text | opsional, maks. 300 karakter |
| daily_goal_minutes | integer | 15–720, default 120 |
| avatar_color | text | kode hex, default `#6c5ce7` |
| created_at, updated_at | timestamptz | |

## 4. Trigger

| Trigger | Tabel | Fungsi |
|---------|-------|--------|
| `trg_projects_updated_at`, `trg_tasks_updated_at`, `trg_user_settings_updated_at` | projects, tasks, user_settings | mengisi `updated_at` saat update |
| `trg_tasks_completed_at` | tasks | mengisi `completed_at` saat status menjadi `done`, mengosongkannya saat keluar dari `done` |

## 5. Fungsi (dipanggil via `supabase.rpc`)

| Fungsi | Parameter | Mengembalikan |
|--------|-----------|---------------|
| `get_daily_focus` | `p_days` (7), `p_tz` ('Asia/Jakarta') | baris `day`, `total_minutes` |
| `get_focus_by_project` | `p_days` (7) | baris `project_id`, `project_name`, `color`, `total_minutes` |
| `get_completed_count` | `p_days` (7) | integer |
| `get_streak` | `p_tz` ('Asia/Jakarta') | integer |

## 6. Keamanan (RLS)

- RLS aktif di semua tabel. Policy: `for all to authenticated` dengan `user_id = (select auth.uid())`.
- Tabel anak (`tasks`, `subtasks`, `focus_sessions`) juga memeriksa bahwa induknya milik user yang sama pada `with check`.
- Role `anon` (belum login) **tidak punya akses** ke tabel mana pun.
- Pola `(select auth.uid())` (dibungkus select) dipakai agar nilainya dihitung sekali per query, bukan per baris, sehingga lebih cepat.

## 7. Contoh migrasi (untuk panduan)

Kasus: fitur **label** pada tugas, ditambahkan di Phase 9.

File: `supabase/migrations/20261220100000_add_tags_to_tasks.sql`

```sql
-- Alasan: fitur label/tag pada tugas (PRD F-16)
begin;

alter table public.tasks
  add column if not exists tags text[] not null default '{}';

create index if not exists idx_tasks_tags on public.tasks using gin (tags);

commit;

-- DOWN:
-- begin;
--   drop index if exists public.idx_tasks_tags;
--   alter table public.tasks drop column if exists tags;
-- commit;
```

Karena hanya menambah kolom pada tabel yang sudah punya RLS, tidak perlu policy baru.

## 8. Riwayat migrasi

| Tanggal | File | Ringkasan | Sudah dijalankan? |
|---------|------|-----------|-------------------|
| (Phase 0) | `schema.sql` | Skema dasar: 5 tabel, trigger, RLS, 4 fungsi statistik | [x] |
| 2026-12-16 | `20261216155200_grant_authenticated_tables.sql` | Memberikan GRANT akses tabel & fungsi RPC ke role `authenticated` | [x] |
| 2026-12-20 | `20261220102500_create_profiles_table.sql` | Membuat tabel `public.profiles` beserta RLS & GRANT untuk halaman Profil | [ ] |

> Agent: tambahkan baris baru di sini setiap membuat migrasi. Pengguna: centang kolom terakhir setelah menjalankan SQL-nya.

## 9. Tips pengecekan manual

```sql
-- Apakah RLS aktif di semua tabel?
select tablename, rowsecurity from pg_tables where schemaname = 'public';

-- Daftar policy
select tablename, policyname, cmd from pg_policies where schemaname = 'public';

-- Jumlah baris per tabel
select 'projects' as t, count(*) from public.projects
union all select 'tasks', count(*) from public.tasks
union all select 'focus_sessions', count(*) from public.focus_sessions;
```

Catatan: di SQL Editor, query berjalan sebagai admin sehingga **RLS tidak berlaku**. Untuk menguji RLS, uji lewat aplikasi dengan dua akun berbeda.