create table if not exists custom_pokemon (
  id text primary key,
  name text not null,
  types text[] not null default '{}',
  abilities text[] not null default '{}',
  stats jsonb not null default '[]',
  created_at timestamptz default now()
);

create table if not exists custom_berries (
  id text primary key,
  name text not null,
  firmness text,
  flavors jsonb default '[]',
  natural_gift_type text,
  smoothness int,
  created_at timestamptz default now()
);
