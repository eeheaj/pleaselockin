create extension if not exists pgcrypto;

create table if not exists app_users (
  id uuid primary key default gen_random_uuid(),
  unique_login_id text unique not null,
  password_hash text not null,
  password_salt text not null,
  created_at timestamp default now()
);

create table if not exists habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references app_users(id) on delete cascade,
  habit_name text not null,
  daily_goal_minutes integer not null,
  neutral_threshold_minutes integer not null,
  green_threshold_minutes integer not null,
  color text default 'strawberry',
  note text,
  created_at timestamp default now()
);

create table if not exists habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references app_users(id) on delete cascade,
  habit_id uuid references habits(id) on delete cascade,
  log_date date not null,
  minutes_spent integer not null default 0,
  completed boolean default false,
  sticker_level integer not null,
  sticker_emoji text not null,
  note text,
  created_at timestamp default now(),
  unique (user_id, habit_id, log_date)
);

