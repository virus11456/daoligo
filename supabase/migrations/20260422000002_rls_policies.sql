-- RLS 政策：所有使用者資料表全面啟用，內容表僅讀

-- profiles
alter table profiles enable row level security;

drop policy if exists "profiles_select_public" on profiles;
create policy "profiles_select_public" on profiles
  for select using (true);

drop policy if exists "profiles_update_self" on profiles;
create policy "profiles_update_self" on profiles
  for update using (auth.uid() = id);

-- user_stage_progress
alter table user_stage_progress enable row level security;

drop policy if exists "usp_self_all" on user_stage_progress;
create policy "usp_self_all" on user_stage_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- user_question_srs
alter table user_question_srs enable row level security;

drop policy if exists "srs_self_all" on user_question_srs;
create policy "srs_self_all" on user_question_srs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- daily_quests
alter table daily_quests enable row level security;

drop policy if exists "dq_self_all" on daily_quests;
create policy "dq_self_all" on daily_quests
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- events
alter table events enable row level security;

drop policy if exists "events_self_select" on events;
create policy "events_self_select" on events
  for select using (auth.uid() = user_id);

-- 內容資料表：登入者可讀；付費章節僅付費會員可讀
alter table scriptures enable row level security;
alter table sects enable row level security;
alter table chapters enable row level security;
alter table stages enable row level security;
alter table questions enable row level security;

drop policy if exists "scriptures_all_read" on scriptures;
create policy "scriptures_all_read" on scriptures for select using (true);

drop policy if exists "sects_read" on sects;
create policy "sects_read" on sects
  for select using (
    is_premium = false
    or exists (
      select 1 from profiles p
      where p.id = auth.uid()
        and p.membership_tier in ('daoyou','zhenren')
        and (p.membership_expires_at is null or p.membership_expires_at > now())
    )
  );

drop policy if exists "chapters_read" on chapters;
create policy "chapters_read" on chapters
  for select using (
    is_premium = false
    or exists (
      select 1 from profiles p
      where p.id = auth.uid()
        and p.membership_tier in ('daoyou','zhenren')
        and (p.membership_expires_at is null or p.membership_expires_at > now())
    )
  );

drop policy if exists "stages_read" on stages;
create policy "stages_read" on stages
  for select using (
    exists (
      select 1 from chapters c
      where c.id = chapter_id
        and (
          c.is_premium = false
          or exists (
            select 1 from profiles p
            where p.id = auth.uid()
              and p.membership_tier in ('daoyou','zhenren')
              and (p.membership_expires_at is null or p.membership_expires_at > now())
          )
        )
    )
  );

drop policy if exists "questions_read" on questions;
create policy "questions_read" on questions
  for select using (
    exists (
      select 1 from stages s
      join chapters c on c.id = s.chapter_id
      where s.id = stage_id
        and (
          c.is_premium = false
          or exists (
            select 1 from profiles p
            where p.id = auth.uid()
              and p.membership_tier in ('daoyou','zhenren')
              and (p.membership_expires_at is null or p.membership_expires_at > now())
          )
        )
    )
  );

-- friendships
alter table friendships enable row level security;

drop policy if exists "friendships_self" on friendships;
create policy "friendships_self" on friendships
  for all using (auth.uid() = user_id or auth.uid() = friend_id)
  with check (auth.uid() = user_id);

-- leagues / league_members：公開讀
alter table leagues enable row level security;
alter table league_members enable row level security;

drop policy if exists "leagues_read" on leagues;
create policy "leagues_read" on leagues for select using (true);

drop policy if exists "league_members_read" on league_members;
create policy "league_members_read" on league_members for select using (true);

drop policy if exists "league_members_self_insert" on league_members;
create policy "league_members_self_insert" on league_members
  for insert with check (auth.uid() = user_id);

-- purchases：僅本人可見
alter table purchases enable row level security;

drop policy if exists "purchases_self" on purchases;
create policy "purchases_self" on purchases
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
