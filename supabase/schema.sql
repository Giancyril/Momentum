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
-- =============================================================
-- FEATURE ADDITIONS (Advanced Features v2)
-- =============================================================

-- Meal Plans
create table if not exists public.meal_plans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  plan_date date not null,
  plan_type text check (plan_type in ('day', 'week')) default 'day',
  calorie_target int not null,
  protein_target_g int not null,
  carbs_target_g int not null,
  fat_target_g int not null,
  dietary_preferences text[] default '{}',
  created_at timestamp with time zone default now()
);

create table if not exists public.meal_plan_items (
  id uuid default uuid_generate_v4() primary key,
  meal_plan_id uuid references public.meal_plans(id) on delete cascade not null,
  day_number int not null default 1,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')) not null,
  name text not null,
  description text,
  calories int not null,
  protein_g numeric(6,1) not null,
  carbs_g numeric(6,1) not null,
  fat_g numeric(6,1) not null,
  ingredients text[] default '{}',
  fdc_verified boolean default false
);

-- Body Measurements
create table if not exists public.body_measurements (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  measured_at date not null default current_date,
  weight_kg numeric(5,2),
  body_fat_pct numeric(4,1),
  chest_cm numeric(5,1),
  waist_cm numeric(5,1),
  hips_cm numeric(5,1),
  left_arm_cm numeric(5,1),
  right_arm_cm numeric(5,1),
  left_thigh_cm numeric(5,1),
  right_thigh_cm numeric(5,1),
  notes text,
  created_at timestamp with time zone default now()
);

create table if not exists public.progress_photos (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  photo_url text not null,
  angle text check (angle in ('front', 'side', 'back')) default 'front',
  taken_at date not null default current_date,
  notes text,
  created_at timestamp with time zone default now()
);

-- Gamification
create table if not exists public.user_xp (
  user_id uuid references public.profiles(id) on delete cascade primary key,
  total_xp int default 0,
  level int default 1,
  updated_at timestamp with time zone default now()
);

create table if not exists public.achievements (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  badge_id text not null,
  badge_name text not null,
  badge_description text not null,
  xp_awarded int default 0,
  unlocked_at timestamp with time zone default now(),
  unique(user_id, badge_id)
);

-- AI Chat Coach
create table if not exists public.chat_sessions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text default 'New Conversation',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.chat_messages (
  id uuid default uuid_generate_v4() primary key,
  session_id uuid references public.chat_sessions(id) on delete cascade not null,
  role text check (role in ('user', 'assistant')) not null,
  content text not null,
  created_at timestamp with time zone default now()
);

-- RLS for new tables
alter table public.meal_plans enable row level security;
alter table public.meal_plan_items enable row level security;
alter table public.body_measurements enable row level security;
alter table public.progress_photos enable row level security;
alter table public.user_xp enable row level security;
alter table public.achievements enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;

create policy "Users manage own meal plans" on public.meal_plans for all using (auth.uid() = user_id);
create policy "Users manage own meal plan items" on public.meal_plan_items for all using (
  auth.uid() = (select user_id from public.meal_plans where id = meal_plan_id)
);
create policy "Users manage own measurements" on public.body_measurements for all using (auth.uid() = user_id);
create policy "Users manage own photos" on public.progress_photos for all using (auth.uid() = user_id);
create policy "Users manage own xp" on public.user_xp for all using (auth.uid() = user_id);
create policy "Users manage own achievements" on public.achievements for all using (auth.uid() = user_id);
create policy "Users manage own chat sessions" on public.chat_sessions for all using (auth.uid() = user_id);
create policy "Users manage own chat messages" on public.chat_messages for all using (
  auth.uid() = (select user_id from public.chat_sessions where id = session_id)
);
