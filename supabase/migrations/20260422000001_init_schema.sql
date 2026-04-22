-- 修真問道 · 初始 Schema
-- 對應開發規格第 06 節

--------------------------------------------------------------------------------
-- 1. profiles 使用者擴展資料
--------------------------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  dao_name text not null,
  avatar_url text,
  birth_datetime timestamptz,
  birth_gender smallint,
  realm smallint not null default 1,
  total_xp int not null default 0,
  lingshi int not null default 0,
  xianyu int not null default 0,
  daoxin_streak int not null default 0,
  daoxin_shields int not null default 0,
  last_active_date date,
  membership_tier text not null default 'free' check (membership_tier in ('free','daoyou','zhenren')),
  membership_expires_at timestamptz,
  primary_scripture text check (primary_scripture in ('shan','yi','ming','xiang','bu')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, dao_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'dao_name', '無名散修_' || substr(new.id::text, 1, 6))
  );
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

--------------------------------------------------------------------------------
-- 2. 內容結構：道典 → 宗門 → 篇章 → 關卡 → 題目
--------------------------------------------------------------------------------
create table if not exists scriptures (
  id text primary key,
  name_zh text not null,
  name_en text,
  description text,
  icon_url text,
  color text,
  display_order smallint
);

create table if not exists sects (
  id text primary key,
  scripture_id text references scriptures(id) on delete cascade,
  name_zh text not null,
  description text,
  difficulty smallint check (difficulty between 1 and 5),
  display_order smallint,
  is_premium boolean not null default false
);

create table if not exists chapters (
  id bigserial primary key,
  sect_id text references sects(id) on delete cascade,
  title text not null,
  description text,
  display_order smallint,
  is_premium boolean not null default false
);

create table if not exists stages (
  id bigserial primary key,
  chapter_id bigint references chapters(id) on delete cascade,
  title text not null,
  stage_type text not null default 'normal' check (stage_type in ('normal','mini_test','gate')),
  display_order smallint,
  required_xp int not null default 0,
  base_xp_reward int not null default 20,
  base_lingshi_reward int not null default 5
);

create table if not exists questions (
  id bigserial primary key,
  stage_id bigint references stages(id) on delete cascade,
  question_type text not null check (question_type in (
    'multiple_choice','matching','ordering','fill_blank','image_hotspot','audio','scenario'
  )),
  content jsonb not null,
  correct_answer jsonb not null,
  explanation text not null,
  difficulty smallint default 1 check (difficulty between 1 and 5),
  tags text[],
  display_order smallint,
  created_at timestamptz default now()
);

--------------------------------------------------------------------------------
-- 3. 使用者學習紀錄
--------------------------------------------------------------------------------
create table if not exists user_stage_progress (
  user_id uuid references profiles(id) on delete cascade,
  stage_id bigint references stages(id) on delete cascade,
  first_completed_at timestamptz,
  last_attempted_at timestamptz,
  best_accuracy real,
  attempts int not null default 0,
  stars smallint default 0 check (stars between 0 and 3),
  primary key (user_id, stage_id)
);

create table if not exists user_question_srs (
  user_id uuid references profiles(id) on delete cascade,
  question_id bigint references questions(id) on delete cascade,
  ease_factor real not null default 2.5,
  interval_days int not null default 1,
  repetitions int not null default 0,
  next_review_date date not null,
  last_quality smallint,
  primary key (user_id, question_id)
);

create index if not exists idx_srs_next_review on user_question_srs(user_id, next_review_date);

create table if not exists daily_quests (
  id bigserial primary key,
  user_id uuid references profiles(id) on delete cascade,
  quest_date date not null,
  quest_type text not null check (quest_type in ('new_stage','review','accuracy')),
  target_value int not null,
  current_value int not null default 0,
  is_completed boolean not null default false,
  xp_reward int,
  lingshi_reward int,
  unique (user_id, quest_date, quest_type)
);

create table if not exists events (
  id bigserial primary key,
  user_id uuid references profiles(id) on delete cascade,
  type text not null,
  payload jsonb,
  created_at timestamptz default now()
);

create index if not exists idx_events_user_created on events(user_id, created_at desc);

--------------------------------------------------------------------------------
-- 4. 社群與商城
--------------------------------------------------------------------------------
create table if not exists friendships (
  user_id uuid references profiles(id) on delete cascade,
  friend_id uuid references profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','blocked')),
  created_at timestamptz default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);

create table if not exists leagues (
  id bigserial primary key,
  season_start date not null,
  season_end date not null,
  tier text not null
);

create table if not exists league_members (
  league_id bigint references leagues(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  weekly_xp int not null default 0,
  final_rank smallint,
  primary key (league_id, user_id)
);

create index if not exists idx_league_xp on league_members(league_id, weekly_xp desc);

create table if not exists purchases (
  id bigserial primary key,
  user_id uuid references profiles(id) on delete cascade,
  product_type text not null,
  product_id text not null,
  amount_twd numeric(10,2),
  payment_provider text,
  transaction_id text unique,
  status text not null default 'pending',
  created_at timestamptz default now()
);

--------------------------------------------------------------------------------
-- 5. RPC：原子化加 XP 與升境界判定
--------------------------------------------------------------------------------
create or replace function add_user_xp(uid uuid, xp int)
returns table (new_total int, realm_up boolean, old_realm smallint, new_realm smallint)
language plpgsql security definer set search_path = public as $$
declare
  old_r smallint;
  new_r smallint;
  new_total_xp int;
begin
  select realm, total_xp + xp into old_r, new_total_xp
    from profiles where id = uid for update;

  new_r := case
    when new_total_xp >= 50000 then 8
    when new_total_xp >= 25000 then 7
    when new_total_xp >= 12000 then 6
    when new_total_xp >= 5000  then 5
    when new_total_xp >= 2000  then 4
    when new_total_xp >= 500   then 3
    when new_total_xp >= 100   then 2
    else 1
  end;

  update profiles
     set total_xp = new_total_xp,
         realm = new_r,
         updated_at = now()
   where id = uid;

  if new_r > old_r then
    insert into events (user_id, type, payload)
    values (uid, 'realm_up', jsonb_build_object('from', old_r, 'to', new_r));
  end if;

  return query select new_total_xp, new_r > old_r, old_r, new_r;
end; $$;
