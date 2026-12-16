-- =====================================================================
-- FocusBoard — Supabase schema
-- Cara pakai: Supabase Dashboard -> SQL Editor -> New query -> tempel
-- seluruh file ini -> Run. Aman dijalankan pada project yang masih kosong.
-- Urutan: 1) tabel  2) index  3) trigger  4) RLS  5) fungsi statistik
-- =====================================================================


-- =====================================================================
-- 1. TABEL
-- Catatan: kolom user_id otomatis terisi dari auth.uid() (user yang login),
-- jadi frontend TIDAK perlu mengirim user_id saat insert.
-- =====================================================================

create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 100),
  description text,
  color       text not null default '#6366f1',
  is_archived boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.tasks (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  project_id   uuid not null references public.projects (id) on delete cascade,
  title        text not null check (char_length(title) between 1 and 200),
  description  text,
  status       text not null default 'todo'   check (status in ('todo', 'doing', 'done')),
  priority     text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  due_date     date,
  position     double precision not null default 1000,  -- urutan kartu (fractional indexing)
  completed_at timestamptz,                             -- diisi otomatis oleh trigger
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table public.subtasks (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  task_id    uuid not null references public.tasks (id) on delete cascade,
  title      text not null check (char_length(title) between 1 and 200),
  is_done    boolean not null default false,
  position   double precision not null default 1000,
  created_at timestamptz not null default now()
);

create table public.focus_sessions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  task_id          uuid not null references public.tasks (id) on delete cascade,
  duration_minutes integer not null check (duration_minutes between 1 and 240),
  started_at       timestamptz not null default now(),
  created_at       timestamptz not null default now()
);

create table public.user_settings (
  user_id       uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  focus_minutes integer not null default 25 check (focus_minutes between 1 and 180),
  break_minutes integer not null default 5  check (break_minutes between 1 and 60),
  updated_at    timestamptz not null default now()
);


-- =====================================================================
-- 2. INDEX (mempercepat query yang paling sering dipakai)
-- =====================================================================

create index idx_projects_user          on public.projects (user_id, is_archived);
create index idx_tasks_board            on public.tasks (project_id, status, position);
create index idx_tasks_user_due         on public.tasks (user_id, due_date);
create index idx_tasks_user_completed   on public.tasks (user_id, completed_at);
create index idx_subtasks_task          on public.subtasks (task_id, position);
create index idx_focus_user_started     on public.focus_sessions (user_id, started_at);
create index idx_focus_task             on public.focus_sessions (task_id);


-- =====================================================================
-- 3. TRIGGER
-- =====================================================================

-- 3a. Perbarui kolom updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create trigger trg_tasks_updated_at
  before update on public.tasks
  for each row execute function public.set_updated_at();

create trigger trg_user_settings_updated_at
  before update on public.user_settings
  for each row execute function public.set_updated_at();

-- 3b. Isi / kosongkan completed_at saat status berubah
create or replace function public.set_task_completed_at()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'done' and (tg_op = 'INSERT' or old.status is distinct from 'done') then
    new.completed_at = now();
  elsif new.status <> 'done' then
    new.completed_at = null;
  end if;
  return new;
end;
$$;

create trigger trg_tasks_completed_at
  before insert or update of status on public.tasks
  for each row execute function public.set_task_completed_at();


-- =====================================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- Aturan: setiap user hanya boleh melihat dan mengubah barisnya sendiri.
-- Untuk tabel anak (tasks, subtasks, focus_sessions), with check juga
-- memastikan induknya (proyek/tugas) milik user yang sama.
-- =====================================================================

alter table public.projects       enable row level security;
alter table public.tasks          enable row level security;
alter table public.subtasks       enable row level security;
alter table public.focus_sessions enable row level security;
alter table public.user_settings  enable row level security;

-- projects
create policy "projects: owner full access"
  on public.projects for all
  to authenticated
  using      (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- tasks
create policy "tasks: owner full access"
  on public.tasks for all
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = (select auth.uid())
    )
  );

-- subtasks
create policy "subtasks: owner full access"
  on public.subtasks for all
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.tasks t
      where t.id = task_id and t.user_id = (select auth.uid())
    )
  );

-- focus_sessions
create policy "focus_sessions: owner full access"
  on public.focus_sessions for all
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.tasks t
      where t.id = task_id and t.user_id = (select auth.uid())
    )
  );

-- user_settings
create policy "user_settings: owner full access"
  on public.user_settings for all
  to authenticated
  using      (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));


-- =====================================================================
-- 5. FUNGSI STATISTIK (dipanggil dari React lewat supabase.rpc)
-- Semuanya security invoker (default): RLS tetap berlaku, dan filter
-- auth.uid() memastikan hanya data milik user yang dihitung.
-- p_tz = zona waktu untuk menentukan batas "hari" (default WIB).
-- =====================================================================

-- 5a. Total menit fokus per hari untuk N hari terakhir (hari tanpa data = 0)
-- Contoh: supabase.rpc('get_daily_focus', { p_days: 7, p_tz: 'Asia/Jakarta' })
create or replace function public.get_daily_focus(
  p_days integer default 7,
  p_tz   text    default 'Asia/Jakarta'
)
returns table (day date, total_minutes bigint)
language sql
stable
as $$
  select
    g::date as day,
    coalesce(sum(fs.duration_minutes), 0)::bigint as total_minutes
  from generate_series(
         ((now() at time zone p_tz)::date - (p_days - 1))::timestamp,
         (now() at time zone p_tz)::date::timestamp,
         interval '1 day'
       ) as g
  left join public.focus_sessions fs
    on fs.user_id = auth.uid()
   and (fs.started_at at time zone p_tz)::date = g::date
  group by g
  order by g;
$$;

-- 5b. Total menit fokus per proyek untuk N hari terakhir
-- Contoh: supabase.rpc('get_focus_by_project', { p_days: 7 })
create or replace function public.get_focus_by_project(
  p_days integer default 7
)
returns table (project_id uuid, project_name text, color text, total_minutes bigint)
language sql
stable
as $$
  select
    p.id,
    p.name,
    p.color,
    sum(fs.duration_minutes)::bigint as total_minutes
  from public.focus_sessions fs
  join public.tasks    t on t.id = fs.task_id
  join public.projects p on p.id = t.project_id
  where fs.user_id = auth.uid()
    and fs.started_at >= now() - make_interval(days => p_days)
  group by p.id, p.name, p.color
  order by total_minutes desc;
$$;

-- 5c. Jumlah tugas selesai dalam N hari terakhir
-- Contoh: supabase.rpc('get_completed_count', { p_days: 7 })
create or replace function public.get_completed_count(
  p_days integer default 7
)
returns integer
language sql
stable
as $$
  select count(*)::integer
  from public.tasks
  where user_id = auth.uid()
    and completed_at >= now() - make_interval(days => p_days);
$$;

-- 5d. Streak: jumlah hari berturut-turut yang punya aktivitas
-- (sesi fokus tersimpan ATAU tugas diselesaikan).
-- Dihitung mundur dari hari ini; bila hari ini belum ada aktivitas tetapi
-- kemarin ada, streak masih dianggap berjalan (dihitung dari kemarin).
-- Contoh: supabase.rpc('get_streak', { p_tz: 'Asia/Jakarta' })
create or replace function public.get_streak(
  p_tz text default 'Asia/Jakarta'
)
returns integer
language sql
stable
as $$
  with activity as (
    select (fs.started_at at time zone p_tz)::date as d
      from public.focus_sessions fs
     where fs.user_id = auth.uid()
    union
    select (tk.completed_at at time zone p_tz)::date
      from public.tasks tk
     where tk.user_id = auth.uid() and tk.completed_at is not null
  ),
  today as (
    select (now() at time zone p_tz)::date as today_d
  ),
  anchor as (
    select case
      when exists (select 1 from activity a, today where a.d = today.today_d)
        then (select today_d from today)
      when exists (select 1 from activity a, today where a.d = today.today_d - 1)
        then (select today_d from today) - 1
      else null
    end as anchor_d
  ),
  numbered as (
    -- Untuk hari-hari berurutan (menurun), d + row_number bernilai sama => satu "pulau".
    select d, d + (row_number() over (order by d desc))::integer as grp
      from activity
  )
  select count(*)::integer
    from numbered
   where grp = (
     select n.grp from numbered n, anchor where n.d = anchor.anchor_d
   );
$$;


-- =====================================================================
-- 6. OPSIONAL (Phase 9): aktifkan Realtime untuk tabel tugas
-- Hapus tanda komentar bila sudah dibutuhkan.
-- =====================================================================
-- alter publication supabase_realtime add table public.tasks;


-- =====================================================================
-- 7. CEK CEPAT (jalankan manual setelah login lewat aplikasi)
-- =====================================================================
-- select * from public.get_daily_focus(7);
-- select * from public.get_focus_by_project(7);
-- select public.get_completed_count(7);
-- select public.get_streak();