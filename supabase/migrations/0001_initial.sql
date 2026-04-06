create extension if not exists "pgcrypto";

create type workspace_role as enum ('owner', 'admin', 'member');
create type prospect_status as enum ('new', 'qualified', 'in_review', 'queued', 'in_progress', 'won', 'paused');
create type campaign_status as enum ('draft', 'active', 'paused');
create type subscription_status as enum ('trialing', 'active', 'past_due', 'canceled');
create type sync_job_status as enum ('pending', 'running', 'failed', 'completed');

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique,
  email varchar(255) not null,
  full_name varchar(255) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null,
  slug varchar(255) not null unique,
  primary_domain varchar(255) not null,
  industry varchar(120),
  outreach_goals text,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role workspace_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.client_sites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  domain varchar(255) not null,
  home_page_url varchar(255) not null,
  target_pages jsonb not null default '[]'::jsonb,
  target_keywords jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.competitors (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  domain varchar(255) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prospects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  domain varchar(255) not null,
  source_url varchar(512) not null,
  link_type varchar(40) not null,
  authority_score integer not null,
  traffic_score integer not null,
  topical_fit_score integer not null,
  contactability_score integer not null,
  difficulty_score integer not null,
  overall_score integer not null,
  status prospect_status not null default 'new',
  assigned_campaign_id uuid,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prospect_contacts (
  id uuid primary key default gen_random_uuid(),
  prospect_id uuid not null references public.prospects(id) on delete cascade,
  name varchar(255) not null,
  role varchar(120),
  email varchar(255),
  confidence integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name varchar(255) not null,
  status campaign_status not null default 'draft',
  target_count integer not null default 0,
  reply_rate integer not null default 0,
  positive_rate integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaign_steps (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  step_order integer not null,
  day_offset integer not null,
  subject varchar(255) not null,
  body_markdown text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaign_messages (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  prospect_id uuid not null references public.prospects(id) on delete cascade,
  inbox_connection_id uuid,
  provider_message_id varchar(255),
  subject varchar(255) not null,
  body_html text not null,
  sent_at timestamptz,
  replied_at timestamptz,
  bounce_detected boolean not null default false,
  opted_out boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inbox_connections (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  provider varchar(40) not null,
  label varchar(255) not null,
  provider_grant_id varchar(255),
  warmup_state varchar(40) not null default 'warming',
  daily_cap integer not null default 25,
  sent_today integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.provider_sync_jobs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  provider varchar(80) not null,
  job_type varchar(80) not null,
  status sync_job_status not null default 'pending',
  payload jsonb,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  stripe_customer_id varchar(255) not null,
  stripe_subscription_id varchar(255) not null unique,
  plan_key varchar(80) not null,
  status subscription_status not null default 'trialing',
  trial_ends_at timestamptz,
  current_period_ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title varchar(255) not null,
  detail text,
  event_type varchar(80) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.client_sites enable row level security;
alter table public.competitors enable row level security;
alter table public.prospects enable row level security;
alter table public.prospect_contacts enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_steps enable row level security;
alter table public.campaign_messages enable row level security;
alter table public.inbox_connections enable row level security;
alter table public.provider_sync_jobs enable row level security;
alter table public.subscriptions enable row level security;
alter table public.activity_events enable row level security;

create or replace function public.is_workspace_member(target_workspace uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.workspace_members wm
    join public.users u on u.id = wm.user_id
    where wm.workspace_id = target_workspace
      and u.auth_user_id = auth.uid()
  );
$$;

create policy "workspace members can select workspaces"
on public.workspaces for select
using (public.is_workspace_member(id));

create policy "workspace members can select workspace_members"
on public.workspace_members for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select client_sites"
on public.client_sites for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select competitors"
on public.competitors for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select prospects"
on public.prospects for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select campaigns"
on public.campaigns for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select inboxes"
on public.inbox_connections for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select provider jobs"
on public.provider_sync_jobs for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select subscriptions"
on public.subscriptions for select
using (public.is_workspace_member(workspace_id));

create policy "workspace members can select activity"
on public.activity_events for select
using (public.is_workspace_member(workspace_id));
