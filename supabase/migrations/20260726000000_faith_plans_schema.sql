-- Faith Plans schema: real Supabase-backed premium entitlement + plan progress/responses.
-- See docs/FAITH_PLANS_BRIEF.md section 2 and "Addenda" for why this exists.

-- ============================================================================
-- profiles: source of truth for premium entitlement.
-- Still toggled by the existing trial/subscribe/cancel buttons for now;
-- RevenueCat will update this same column via webhook once wired up later.
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_premium boolean not null default false,
  premium_trial_ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Auto-create a profile row whenever a new user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- plan_progress: one row per user per plan.
-- ============================================================================
create table if not exists public.plan_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null,
  current_day integer not null default 1,
  streak_count integer not null default 0,
  last_completed_date date,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  check_in_start smallint,
  check_in_end smallint,
  unique (user_id, plan_id)
);

alter table public.plan_progress enable row level security;

create policy "Users can view their own plan progress"
  on public.plan_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own plan progress"
  on public.plan_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own plan progress"
  on public.plan_progress for update
  using (auth.uid() = user_id);

-- ============================================================================
-- plan_day_responses: one row per user per plan per day.
-- What the plan's completion artifact gets assembled from.
-- ============================================================================
create table if not exists public.plan_day_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null,
  day integer not null,
  response_text text,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, plan_id, day)
);

alter table public.plan_day_responses enable row level security;

create policy "Users can view their own plan day responses"
  on public.plan_day_responses for select
  using (auth.uid() = user_id);

create policy "Users can insert their own plan day responses"
  on public.plan_day_responses for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own plan day responses"
  on public.plan_day_responses for update
  using (auth.uid() = user_id);
