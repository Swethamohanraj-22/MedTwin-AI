-- ==============================================================================
-- MedTwin AI: Production-Ready Supabase Database Schema
-- HIPAA-Aligned Principle: Strict Row Level Security (RLS) Isolation
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. USERS PROFILE (Linked to Supabase Auth.users)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text unique not null,
  full_name text not null,
  dob date,
  age int check (age >= 0 and age <= 130),
  gender text,
  emergency_contact_name text not null default 'Not provided',
  emergency_contact_phone text not null default 'Not provided',
  emergency_contact_relation text default 'Family',
  blood_group text,
  allergies text[] default '{}',
  existing_conditions text[] default '{}',
  current_medications_summary text,
  optional_health_notes text,
  notification_preferences jsonb default '{"medicineAlerts": true, "hydrationPings": true, "mealReminders": true, "appointmentAlerts": true, "caregiverAlerts": true, "weeklyEmailDigest": false}'::jsonb,
  is_demo_user boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;
create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Trigger to auto-create profile on auth.users sign up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, is_demo_user)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    false
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. MEDICATIONS
create table if not exists public.medications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  dosage text not null,
  time text not null,
  frequency text not null,
  timing_rule text default 'After food',
  start_date date not null default current_date,
  end_date date,
  notes text,
  is_archived boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.medications enable row level security;
create policy "Users manage own medications" on public.medications for all using (auth.uid() = user_id);

-- 3. MEDICATION LOGS (Tracks daily adherence per dose)
create table if not exists public.medication_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  medication_id uuid references public.medications(id) on delete cascade not null,
  medicine_name text not null,
  dosage text not null,
  scheduled_time text not null,
  taken_at timestamp with time zone,
  status text check (status in ('Taken', 'Pending', 'Missed')) not null default 'Pending',
  date date not null default current_date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.medication_logs enable row level security;
create policy "Users manage own medication logs" on public.medication_logs for all using (auth.uid() = user_id);

-- 4. HYDRATION LOGS & SETTINGS
create table if not exists public.hydration_settings (
  user_id uuid references public.profiles(id) on delete cascade primary key,
  daily_goal_ml int default 2500 check (daily_goal_ml > 0),
  glass_size_ml int default 250 check (glass_size_ml > 0),
  reminder_interval_hours int default 2 check (reminder_interval_hours > 0),
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.hydration_settings enable row level security;
create policy "Users manage own hydration settings" on public.hydration_settings for all using (auth.uid() = user_id);

create table if not exists public.hydration_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  amount_ml int not null check (amount_ml > 0),
  time text not null,
  date date not null default current_date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.hydration_logs enable row level security;
create policy "Users manage own hydration logs" on public.hydration_logs for all using (auth.uid() = user_id);

-- 5. MEALS & ROUTINES
create table if not exists public.meals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  meal_type text check (meal_type in ('Breakfast', 'Lunch', 'Dinner', 'Snacks')) not null,
  name text not null,
  time text not null,
  date date not null default current_date,
  completed boolean default false,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.meals enable row level security;
create policy "Users manage own meals" on public.meals for all using (auth.uid() = user_id);

-- 6. APPOINTMENTS
create table if not exists public.appointments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  doctor_name text not null,
  specialty text,
  clinic_hospital text,
  title text not null,
  date date not null,
  time text not null,
  location text not null,
  notes text,
  status text check (status in ('Upcoming', 'Completed', 'Cancelled')) not null default 'Upcoming',
  reminder_enabled boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.appointments enable row level security;
create policy "Users manage own appointments" on public.appointments for all using (auth.uid() = user_id);

-- 7. SMART REMINDERS
create table if not exists public.reminders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  category text check (category in ('Medicines', 'Hydration', 'Meals', 'Appointments', 'Custom routines')) not null,
  time text not null,
  frequency text not null default 'Daily',
  status text check (status in ('Pending', 'Completed')) not null default 'Pending',
  notes text,
  last_completed_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reminders enable row level security;
create policy "Users manage own reminders" on public.reminders for all using (auth.uid() = user_id);

-- 8. MEDICAL RECORDS
create table if not exists public.medical_records (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  file_name text not null,
  file_type text not null,
  category text check (category in ('Lab reports', 'Prescriptions', 'Medical documents', 'Other health files')) not null,
  upload_date date not null default current_date,
  file_size text not null,
  notes text,
  file_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.medical_records enable row level security;
create policy "Users manage own records" on public.medical_records for all using (auth.uid() = user_id);

-- 9. HEALTH TIMELINE
create table if not exists public.health_timeline (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  event_type text not null,
  title text not null,
  description text not null,
  time text not null,
  date date not null default current_date,
  badge_color text default 'blue',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.health_timeline enable row level security;
create policy "Users manage own health timeline" on public.health_timeline for all using (auth.uid() = user_id);

-- 10. CAREGIVER RELATIONSHIPS & PERMISSIONS
create table if not exists public.caregiver_relationships (
  id uuid default uuid_generate_v4() primary key,
  patient_id uuid references public.profiles(id) on delete cascade not null,
  caregiver_email text not null,
  caregiver_name text not null,
  relationship text not null,
  status text check (status in ('Active', 'Pending Invite', 'Revoked')) not null default 'Pending Invite',
  permissions jsonb default '{"medicationReminders": true, "appointmentInformation": true, "hydrationStatus": false, "selectedHealthRecords": false}'::jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.caregiver_relationships enable row level security;
create policy "Patients manage caregiver relationships" on public.caregiver_relationships 
  for all using (auth.uid() = patient_id);

-- 11. IN-APP NOTIFICATIONS
create table if not exists public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text check (type in ('medication', 'hydration', 'appointment', 'caregiver', 'system')) not null,
  title text not null,
  message text not null,
  is_read boolean default false,
  action_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notifications enable row level security;
create policy "Users manage own notifications" on public.notifications for all using (auth.uid() = user_id);

-- 12. AI CONVERSATIONS & DATA ACCESS AUDIT
create table if not exists public.ai_conversations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  query text not null,
  response text not null,
  data_context_used jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.ai_conversations enable row level security;
create policy "Users manage own AI history" on public.ai_conversations for all using (auth.uid() = user_id);

-- Query Optimization Indexes
create index if not exists idx_medications_user on public.medications(user_id);
create index if not exists idx_med_logs_user_date on public.medication_logs(user_id, date);
create index if not exists idx_hydration_user_date on public.hydration_logs(user_id, date);
create index if not exists idx_meals_user_date on public.meals(user_id, date);
create index if not exists idx_appointments_user_date on public.appointments(user_id, date);
create index if not exists idx_timeline_user_date on public.health_timeline(user_id, date);
create index if not exists idx_notifications_user_unread on public.notifications(user_id, is_read);
create index if not exists idx_caregivers_patient on public.caregiver_relationships(patient_id);
