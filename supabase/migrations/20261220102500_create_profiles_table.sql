-- Alasan: Menambahkan tabel public.profiles untuk menyimpan informasi profil pengguna
-- (nama tampilan, peran/jurusan, bio, target fokus harian, warna avatar) pada halaman Profil.
begin;

create table if not exists public.profiles (
  user_id            uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  full_name          text check (full_name is null or char_length(full_name) <= 100),
  role_title         text check (role_title is null or char_length(role_title) <= 80),
  bio                text check (bio is null or char_length(bio) <= 300),
  daily_goal_minutes integer not null default 120 check (daily_goal_minutes between 15 and 720),
  avatar_color       text not null default '#6c5ce7',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles: owner full access" on public.profiles;
create policy "profiles: owner full access"
  on public.profiles for all
  to authenticated
  using      (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, update, delete on table public.profiles to authenticated;

commit;

-- DOWN:
-- begin;
--   drop policy if exists "profiles: owner full access" on public.profiles;
--   drop trigger if exists trg_profiles_updated_at on public.profiles;
--   drop table if exists public.profiles;
-- commit;
