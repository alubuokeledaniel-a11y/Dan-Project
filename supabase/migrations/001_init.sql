-- Dan Project — Schéma PostgreSQL + RLS + Storage (Phase 4)
create extension if not exists "pgcrypto";

-- 1. Profils utilisateurs
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Utilisateur',
  email text not null,
  role text not null default 'user' check (role in ('user', 'admin', 'super_admin')),
  country_code text not null default 'CD',
  credits integer not null default 15,
  created_at timestamptz not null default now()
);

-- 2. Offres configurables
create table if not exists public.plans (
  id text primary key,
  name text not null,
  price_usd numeric(10,2) not null default 0,
  credits_per_month integer not null default 15,
  max_projects integer,
  active boolean not null default true
);

insert into public.plans (id, name, price_usd, credits_per_month, max_projects) values
  ('gratuit', 'Gratuit', 0, 15, 2),
  ('starter', 'Starter', 7, 80, 8),
  ('business', 'Business', 15, 250, null),
  ('entreprise', 'Entreprise', 20, 600, null)
on conflict (id) do nothing;

-- 3. Abonnements
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id text not null references public.plans(id),
  status text not null default 'active' check (status in ('active', 'past_due', 'canceled')),
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);

-- 4. Grand livre des crédits IA (ajout seul)
create table if not exists public.credit_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  delta integer not null,
  reason text not null,
  created_at timestamptz not null default now()
);

-- 5. Projets
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  type text not null,
  sector text not null default '',
  country_code text not null default 'CD',
  province text not null default '',
  city text not null default '',
  promoter text not null default '',
  initial_description text not null default '',
  status text not null default 'brouillon' check (status in ('brouillon', 'en_cours', 'termine')),
  current_step integer not null default 1,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Sections rédigées (CONTENU PRIVÉ — aucune lecture admin)
create table if not exists public.project_sections (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  section_key text not null,
  content text not null default '',
  updated_at timestamptz not null default now(),
  unique (project_id, section_key)
);

-- 7. Entrées financières (CONTENU PRIVÉ — aucune lecture admin)
create table if not exists public.finance_inputs (
  project_id uuid primary key references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  currency text not null default 'USD',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 8. Documents générés (CONTENU PRIVÉ — aucune lecture admin)
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  doc_type text not null,
  format text not null check (format in ('pdf', 'docx', 'xlsx', 'pptx')),
  storage_path text not null,
  created_at timestamptz not null default now()
);

-- 9. Paiements
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null,
  amount_usd numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'refunded')),
  reference text,
  created_at timestamptz not null default now()
);

-- 10. Messages de contact & Notifications
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  whatsapp text not null,
  country text not null,
  message text not null,
  admin_reply text,
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) — Isolation stricte
-- ============================================================
alter table public.profiles enable row level security;
alter table public.plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.credit_transactions enable row level security;
alter table public.projects enable row level security;
alter table public.project_sections enable row level security;
alter table public.finance_inputs enable row level security;
alter table public.documents enable row level security;
alter table public.payments enable row level security;
alter table public.notifications enable row level security;

create policy "profiles_self" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "plans_read_all" on public.plans
  for select using (true);

create policy "subscriptions_owner" on public.subscriptions
  for select using (auth.uid() = user_id);

create policy "credits_owner" on public.credit_transactions
  for select using (auth.uid() = user_id);

create policy "projects_owner" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "sections_owner_only" on public.project_sections
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "finance_owner_only" on public.finance_inputs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "documents_owner_only" on public.documents
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "payments_owner" on public.payments
  for select using (auth.uid() = user_id);

create policy "notifications_owner" on public.notifications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- STORAGE — Bucket privé pour les documents exportés
-- ============================================================
insert into storage.buckets (id, name, public)
values ('documents', 'documents', false)
on conflict (id) do nothing;

create policy "documents_storage_owner" on storage.objects
  for all using (
    bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text
  );
