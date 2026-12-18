create table players (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  teams text[] not null,
  created_at timestamptz not null default now()
);

create table fines (
  id uuid primary key default gen_random_uuid(),
  from_player text not null,
  to_player text not null,
  off_team text not null,
  opp_team text not null,
  fine_type text not null check (fine_type in ('red-card', 'own-goal', 'hammered')),
  match_label text not null,
  detail text not null,
  match_id text not null,
  notified boolean not null default false,
  created_at timestamptz not null default now()
);

-- One pint per pair per match, even if two polls overlap.
create unique index fines_one_per_pair on fines
  (match_id, least(from_player, to_player), greatest(from_player, to_player));

create table settings (
  id int primary key check (id = 1),
  mode text not null default '2026' check (mode in ('2022', '2026'))
);
insert into settings (id) values (1);

-- No policies: only the server, using the service role key, can read or write.
alter table players enable row level security;
alter table fines enable row level security;
alter table settings enable row level security;

create function replace_draw(new_mode text, squads jsonb) returns void
language plpgsql as $$
begin
  delete from fines where true;
  delete from players where true;
  insert into players (name, teams)
    select s->>'name', array(select jsonb_array_elements_text(s->'teams'))
    from jsonb_array_elements(squads) s;
  update settings set mode = new_mode where id = 1;
end $$;
revoke execute on function replace_draw from public, anon, authenticated;
grant execute on function replace_draw to service_role;
