-- ====================================================================
-- THE PUBLIC AFFAIRS (TPA) - DATABASE SCHEMA & POLICIES
-- Run this script in: Supabase Dashboard > SQL Editor > Run
-- Project URL: https://naboywgusouaxwmwlymb.supabase.co
-- ====================================================================

-- 1. ADMINS TABLE & FUNCTION
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Whitelist default editorial & admin emails
insert into public.admins (email) 
values 
  ('admin@thepublicaffairs.com'),
  ('editor@thepublicaffairs.com')
on conflict (email) do nothing;

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (
    select 1 from public.admins 
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Allow public reading of admins list for validation if authenticated or helper checks
drop policy if exists "admins read" on public.admins;
create policy "admins read" on public.admins for select to authenticated using (true);

-- 2. SUBMISSIONS TABLE (Articles, Press Releases, Memberships, Careers, Inquiries, Newsletters)
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('article','press_release','membership','career','help','newsletter','contact')),
  name text,
  email text not null,
  phone text,
  organisation text,
  subject text,
  message text,
  link text,
  extra jsonb default '{}'::jsonb,
  status text not null default 'new' check (status in ('new','reviewed','approved','rejected')),
  created_at timestamptz not null default now(),
  constraint len_chk check (length(coalesce(message,'')) <= 100000 and length(email) <= 254)
);

alter table public.submissions enable row level security;

-- Anyone can submit (anonymous public & authenticated)
drop policy if exists "anyone can submit" on public.submissions;
create policy "anyone can submit" on public.submissions 
  for insert to anon, authenticated 
  with check (true);

-- Admins can read, update status, and delete submissions
drop policy if exists "admin read" on public.submissions;
create policy "admin read" on public.submissions 
  for select to authenticated 
  using (public.is_admin());

drop policy if exists "admin update" on public.submissions;
create policy "admin update" on public.submissions 
  for update to authenticated 
  using (public.is_admin()) 
  with check (public.is_admin());

drop policy if exists "admin delete" on public.submissions;
create policy "admin delete" on public.submissions 
  for delete to authenticated 
  using (public.is_admin());

-- 3. POSTS TABLE (TPA News, Blog, Press Releases)
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'blog' check (category in ('blog','news','press')),
  title text not null,
  excerpt text,
  body text,
  author text default 'Editorial Desk',
  read_time text default '4 min read',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

-- Public can read all published posts
drop policy if exists "public read published" on public.posts;
create policy "public read published" on public.posts 
  for select to anon, authenticated 
  using (published = true or public.is_admin());

-- Admins can create, update, and delete posts
drop policy if exists "admin write posts" on public.posts;
create policy "admin write posts" on public.posts 
  for all to authenticated 
  using (public.is_admin()) 
  with check (public.is_admin());

-- ====================================================================
-- SEED INITIAL EDITORIAL POSTS (Optional, safe to run)
-- ====================================================================
insert into public.posts (category, title, excerpt, body, author, read_time, published)
values
(
  'news',
  'National Policy & Governance: Bridging the Divide Between Intent and Execution',
  'An in-depth analysis of how policy communication directly impacts public understanding and democratic engagement across Indian states.',
  'In any constitutional democracy, the gap between policy formulation and public comprehension is where governance either succeeds or falters. While legislative intent may be clearly drafted within official gazettes, citizens, institutions, and businesses require clear, transparent, and balanced explanations.\n\nAt The Public Affairs, we track legislative reforms, executive notifications, and parliamentary committees with rigorous editorial independence, highlighting the societal impact before decisions become institutional reality.',
  'Editorial Desk',
  '5 min read',
  true
),
(
  'blog',
  'How to Publish Your Article on The Public Affairs: Guidelines for Contributors',
  'A comprehensive walkthrough for scholars, legal professionals, and policy analysts pitching original, research-backed commentary.',
  'The Public Affairs welcomes submissions from policy analysts, legal luminaries, academics, civil servants, and journalists. We evaluate articles based on intellectual rigor, factual accuracy, objective tone, and constructive perspective.\n\nSubmissions must be original, cite reliable data or jurisprudence, and range between 800 and 1,500 words. Read through our Write for Us portal or reach out directly to editor@thepublicaffairs.com.',
  'Managing Editor',
  '3 min read',
  true
),
(
  'press',
  'The Strategic Role of Verified Press Releases in Modern Democratic Institutions',
  'Why institutional transparency, accurate corporate announcements, and verified public relations strengthen credibility in the digital era.',
  'A press release serves as the foundational factual record for public figures, corporate leadership, and governmental bodies. In an era plagued by misinformation and rapid speculation, verified institutional releases give journalists reliable source material and guarantee that announcements are accurately chronicled.',
  'Communications Team',
  '4 min read',
  true
)
on conflict do nothing;
