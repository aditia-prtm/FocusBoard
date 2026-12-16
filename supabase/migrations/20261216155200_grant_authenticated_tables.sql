-- Alasan: Memberikan izin (GRANT) tabel dan fungsi RPC ke role authenticated
-- agar user yang sudah login dapat mengakses datanya (tetap dibatasi RLS).
begin;

grant usage on schema public to authenticated;

grant select, insert, update, delete
  on public.projects,
     public.tasks,
     public.subtasks,
     public.focus_sessions,
     public.user_settings
  to authenticated;

grant execute
  on function public.get_daily_focus(integer, text),
              public.get_focus_by_project(integer),
              public.get_completed_count(integer),
              public.get_streak(text)
  to authenticated;

commit;

-- DOWN:
-- begin;
--   revoke execute
--     on function public.get_daily_focus(integer, text),
--                 public.get_focus_by_project(integer),
--                 public.get_completed_count(integer),
--                 public.get_streak(text)
--     from authenticated;
--   revoke select, insert, update, delete
--     on public.projects,
--        public.tasks,
--        public.subtasks,
--        public.focus_sessions,
--        public.user_settings
--     from authenticated;
-- commit;
