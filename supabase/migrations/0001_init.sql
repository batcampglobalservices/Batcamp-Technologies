-- Batcamp Technologies — website data
-- Run in the Supabase SQL editor (or `supabase db push`).
-- All access goes through the server using the service-role key, so RLS is
-- enabled with NO public policies: the anon key cannot read or write anything.

create extension if not exists pgcrypto;

-- ——— Enquiries (contact, project, partnership, business, general) ———
create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  type        text not null check (type in ('business', 'project', 'partnership', 'general')),
  status      text not null default 'new' check (status in ('new', 'in_progress', 'replied', 'archived')),
  name        text not null,
  email       text not null,
  company     text,
  phone       text,
  message     text not null,
  details     jsonb not null default '{}'::jsonb,   -- type-specific answers (budget, timeline, …)
  product     text,                                 -- product slug, when enquiring about one
  source_path text,                                 -- page the visitor came from
  notes       text,                                 -- internal notes from the admin
  user_agent  text,
  visitor_id  text                                  -- daily-rotating anonymous hash, never a raw IP
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_type_status_idx on public.enquiries (type, status);

-- ——— Page views (privacy-respecting analytics) ———
create table if not exists public.page_views (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  path        text not null,
  referrer    text,          -- host only, e.g. "google.com"
  utm_source  text,
  device      text,          -- mobile | tablet | desktop
  browser     text,
  country     text,          -- from the hosting provider's geo header, if present
  visitor_id  text not null  -- sha256(ip + user agent + day + salt); rotates daily
);

create index if not exists page_views_created_at_idx on public.page_views (created_at desc);
create index if not exists page_views_path_idx on public.page_views (path);

alter table public.enquiries  enable row level security;
alter table public.page_views enable row level security;
-- Intentionally no policies. Only the service role (server-side) can access these tables.

-- Optional housekeeping: keep 13 months of page views.
-- delete from public.page_views where created_at < now() - interval '13 months';
