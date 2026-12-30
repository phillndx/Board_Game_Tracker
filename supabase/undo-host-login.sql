-- Undo host-login.sql: goes back to open access, where anyone can read and
-- change game sessions without signing in. No game data is removed.
begin;
drop policy if exists host_only on public.game_sessions;
drop function if exists public.save_player_card(text, text, timestamptz, jsonb, jsonb);
drop function if exists public.player_session(text, text, timestamptz);
drop function if exists public.player_sessions(text);
drop function if exists public.is_host();
drop table if exists public.app_host;
grant select, insert, update on public.game_sessions to anon, authenticated;
create policy open_access on public.game_sessions for all to anon, authenticated
  using (true) with check (true);
commit;
