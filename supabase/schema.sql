-- Lirox Studio — Lead Generation & Status Tracking Schema
-- Run this migration inside your Supabase SQL Editor.

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'lead_status') then
    create type public.lead_status as enum (
      'new',
      'reviewing',
      'proposal_sent',
      'in_progress',
      'won',
      'closed'
    );
  end if;
end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_id text unique not null,
  service_type text not null,
  business_name text not null,
  business_type text not null default '',
  project_details text not null,
  timeline text not null default 'flexible',
  budget_range text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  preferred_channel text not null default 'whatsapp',
  status public.lead_status not null default 'new',
  public_note text not null default 'Inquiry received. We will review your scope and respond within 24 business hours.',
  internal_note text not null default '',
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_reference_id_idx on public.leads (reference_id);
create index if not exists leads_email_lower_idx on public.leads (lower(email));
create index if not exists leads_status_created_idx on public.leads (status, created_at desc);

create table if not exists public.lead_events (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  status public.lead_status not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists lead_events_lead_id_idx on public.lead_events (lead_id, created_at desc);

-- Auto-update updated_at timestamp on changes
create or replace function public.handle_leads_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_leads_updated_at on public.leads;
create trigger set_leads_updated_at
  before update on public.leads
  for each row
  execute function public.handle_leads_updated_at();

-- Strict Row Level Security (RLS)
-- All reads, status lookups, and updates go through Next.js server API routes
-- using SUPABASE_SERVICE_ROLE_KEY so leads are never exposed publicly.
alter table public.leads enable row level security;
alter table public.lead_events enable row level security;

revoke all on public.leads from anon, authenticated;
revoke all on public.lead_events from anon, authenticated;

-- Optional: If you ever want direct browser anon inserts without service role,
-- uncomment ONLY the insert policy below (never grant public SELECT).
-- grant insert on public.leads to anon;
-- create policy "Allow public lead insert" on public.leads
--   for insert to anon
--   with check (status = 'new');
