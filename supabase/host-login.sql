-- Host login for the Board Game Live Tracker.
-- Run once in the Supabase SQL Editor, AFTER creating the host account
-- (Authentication > Users) and turning off new sign-ups.
-- Everything runs in one transaction: if any step fails, nothing changes.
-- To go back, run undo-host-login.sql.
begin;

-- The single host account. The primary key allows only one row.
create table if not exists public.app_host (
  only_row boolean primary key default true check (only_row),
  user_id uuid not null references auth.users (id)
);
alter table public.app_host enable row level security;
revoke all on public.app_host from public, anon, authenticated;

do $$
begin
  if not exists (select 1 from public.app_host) then
    if (select count(*) from auth.users) <> 1 then
      raise exception 'Expected exactly 1 account under Authentication > Users, found %. Nothing was changed.',
        (select count(*) from auth.users);
    end if;
    insert into public.app_host (user_id) select id from auth.users;
  end if;
end $$;

create or replace function public.is_host() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.app_host where user_id = auth.uid());
$$;

-- Direct table access is for the host only: remove every existing policy first.
alter table public.game_sessions enable row level security;
do $$
declare p record;
begin
  for p in select policyname from pg_policies
           where schemaname = 'public' and tablename = 'game_sessions' loop
    execute format('drop policy %I on public.game_sessions', p.policyname);
  end loop;
end $$;
revoke all on public.game_sessions from public, anon, authenticated;
grant select, insert, update on public.game_sessions to authenticated;
create policy host_only on public.game_sessions for all to authenticated
  using ((select public.is_host())) with check ((select public.is_host()));

-- Players (no account) can read the sessions in a room if they know its code.
create or replace function public.player_sessions(p_room text)
returns setof public.game_sessions
language sql stable security definer set search_path = '' as $$
  select * from public.game_sessions
  where room_code = p_room and length(p_room) > 0
  order by updated_at desc;
$$;

-- One session, only if it changed since the version the player already has.
create or replace function public.player_session(p_room text, p_id text, p_known timestamptz default null)
returns setof public.game_sessions
language sql stable security definer set search_path = '' as $$
  select * from public.game_sessions
  where id::text = p_id and room_code = p_room and length(p_room) > 0
    and updated_at is distinct from p_known;
$$;

-- Players can save one existing card, plus the Gloomhaven elements. Nothing else.
-- Returns the saved session, or no rows if someone saved since p_version.
create or replace function public.save_player_card(
  p_room text, p_id text, p_version timestamptz, p_card jsonb, p_elements jsonb default null)
returns setof public.game_sessions
language plpgsql security definer set search_path = '' as $$
declare
  s public.game_sessions;
  st jsonb;
  list_key text;
  pos int;
  old jsonb;
  card jsonb;
  k text;
  v jsonb;
begin
  select * into s from public.game_sessions
    where id::text = p_id and room_code = p_room and length(p_room) > 0 for update;
  if not found then
    raise exception 'Session not found' using errcode = '22023';
  end if;
  if s.updated_at is distinct from p_version then
    return;
  end if;
  st := s.state_json::jsonb;

  if p_card is not null and jsonb_typeof(p_card) <> 'null' then
    if jsonb_typeof(p_card) <> 'object' or length(p_card::text) > 5000 then
      raise exception 'Invalid card' using errcode = '22023';
    end if;
    list_key := case when jsonb_typeof(st -> 'players') = 'array' then 'players' else 'entities' end;

    -- Sessions from before ids existed use L0, L1, ... by position (see sync.js)
    select t.ord::int - 1, t.item into pos, old
      from jsonb_array_elements(st -> list_key) with ordinality as t (item, ord)
      where coalesce(t.item ->> 'id', 'L' || (t.ord - 1)) = p_card ->> 'id'
      order by (t.item ? 'id') desc
      limit 1;
    if old is null or old ->> 'kind' = 'monster' or old ? 'group' then
      raise exception 'Not a player card' using errcode = '42501';
    end if;

    foreach k in array array['hp','maxHp','init','level','gold','xp','weapon','keys','treasure',
      'sanity','maxSanity','stamina','maxStamina','money','clues'] loop
      if p_card ? k and jsonb_typeof(p_card -> k) <> 'number' then
        raise exception 'Invalid value for %', k using errcode = '22023';
      end if;
    end loop;
    foreach k in array array['conditions','status','stops','spells'] loop
      if p_card ? k and jsonb_typeof(p_card -> k) <> 'array' then
        raise exception 'Invalid value for %', k using errcode = '22023';
      end if;
    end loop;

    -- The host controls names, and what is a hero, monster or group
    card := p_card - 'name' - 'kind' - 'group';
    if old ? 'name' then card := card || jsonb_build_object('name', old -> 'name'); end if;
    if old ? 'kind' then card := card || jsonb_build_object('kind', old -> 'kind'); end if;
    st := jsonb_set(st, array[list_key, pos::text], card);
  end if;

  if p_elements is not null and jsonb_typeof(p_elements) = 'object'
     and jsonb_typeof(st -> 'elements') = 'object' then
    for k, v in select * from jsonb_each(p_elements) loop
      if k not in ('Fire','Ice','Air','Earth','Light','Dark')
         or v not in ('"inert"'::jsonb, '"strong"'::jsonb, '"waning"'::jsonb) then
        raise exception 'Invalid element' using errcode = '22023';
      end if;
      st := jsonb_set(st, array['elements', k], v);
    end loop;
  end if;

  return query update public.game_sessions
    set state_json = st, updated_at = clock_timestamp()
    where id = s.id returning *;
end $$;

revoke all on function public.is_host() from public;
revoke all on function public.player_sessions(text) from public;
revoke all on function public.player_session(text, text, timestamptz) from public;
revoke all on function public.save_player_card(text, text, timestamptz, jsonb, jsonb) from public;
grant execute on function public.is_host() to anon, authenticated;
grant execute on function public.player_sessions(text) to anon, authenticated;
grant execute on function public.player_session(text, text, timestamptz) to anon, authenticated;
grant execute on function public.save_player_card(text, text, timestamptz, jsonb, jsonb) to anon, authenticated;

commit;
