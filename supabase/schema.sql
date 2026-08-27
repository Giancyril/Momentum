-- ═══════════════════════════════════════════════════════════════════
-- AI Fitness Coach — Supabase Postgres Schema
-- Run this in Supabase SQL Editor (Dashboard → SQL Editor → New Query)
-- ═══════════════════════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── User Profiles ─────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  fitness_goal text check (fitness_goal in (
    'hypertrophy', 'fat_loss', 'endurance', 'general_health'
  )) default 'general_health',
  experience_level text check (experience_level in (
    'beginner', 'intermediate', 'advanced'
  )) default 'beginner',
  available_equipment text default 'full_gym',
  days_per_week int default 4 check (days_per_week between 1 and 7),
  calorie_target int default 2200,
  protein_target_g int default 150,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Auto-create profile on new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Meal Logs ─────────────────────────────────────────────────────
create table if not exists public.meal_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')) not null,
  photo_url text,
  total_calories int not null,
  protein_g numeric(6,1) not null,
  carbs_g numeric(6,1) not null,
  fat_g numeric(6,1) not null,
  is_fully_verified boolean default true,
  logged_at timestamp with time zone default now()
);

create table if not exists public.meal_items (
  id uuid default uuid_generate_v4() primary key,
  meal_log_id uuid references public.meal_logs(id) on delete cascade not null,
  name text not null,
  portion_grams numeric(6,1) not null,
  calories int not null,
  protein_g numeric(6,1) not null,
  carbs_g numeric(6,1) not null,
  fat_g numeric(6,1) not null,
  fiber_g numeric(6,1) default 0,
  fdc_id int,            -- null = not found in USDA, used fallback estimate
  confidence text check (confidence in ('high', 'medium', 'low', 'unverified')) default 'high',
  is_verified boolean default true
);

-- ── Workout Plans ─────────────────────────────────────────────────
create table if not exists public.workout_plans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  goal text not null,
  experience_level text not null,
  duration_weeks int default 4,
  plan_data jsonb not null,   -- Full WorkoutWeek[] array
  safety_note text not null,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

-- ── Workout Sessions (completed) ──────────────────────────────────
create table if not exists public.workout_sessions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  workout_plan_id uuid references public.workout_plans(id) on delete set null,
  exercise_name text not null,
  reps_completed int not null,
  sets_completed int not null,
  form_accuracy_score numeric(4,1),
  common_form_flags jsonb default '[]'::jsonb,
  completed_at timestamp with time zone default now()
);

-- ── Daily Habit Logs ──────────────────────────────────────────────
create table if not exists public.habit_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  log_date date not null,
  water_ml int default 0,
  sleep_hours numeric(3,1) default 0,
  weight_kg numeric(5,2),
  workout_completed boolean default false,
  custom_habits jsonb default '{}'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(user_id, log_date)
);

-- ── Weekly AI Insights ────────────────────────────────────────────
create table if not exists public.weekly_summaries (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  week_start_date date not null,
  summary_markdown text not null,
  highlight_metrics jsonb not null,
  created_at timestamp with time zone default now(),
  unique(user_id, week_start_date)
);

-- ── Row-Level Security ────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.meal_logs enable row level security;
alter table public.meal_items enable row level security;
alter table public.workout_plans enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.habit_logs enable row level security;
alter table public.weekly_summaries enable row level security;

-- Profiles: users can only read/write their own
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Meals
create policy "Users can manage own meals" on public.meal_logs
  for all using (auth.uid() = user_id);
create policy "Users can manage own meal items" on public.meal_items
  for all using (
    auth.uid() = (select user_id from public.meal_logs where id = meal_log_id)
  );

-- Workouts
create policy "Users can manage own workouts" on public.workout_plans
  for all using (auth.uid() = user_id);
create policy "Users can manage own sessions" on public.workout_sessions
  for all using (auth.uid() = user_id);

-- Habits
create policy "Users can manage own habits" on public.habit_logs
  for all using (auth.uid() = user_id);

-- Insights
create policy "Users can manage own insights" on public.weekly_summaries
  for all using (auth.uid() = user_id);