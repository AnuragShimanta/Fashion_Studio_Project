-- 001: core tables, atomic counters, row-level security
-- Run once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement is idempotent. Nothing existing is dropped.

-- ---------------------------------------------------------------------------
-- Free-tier usage: one row per user per month
-- ---------------------------------------------------------------------------
create table if not exists public.generation_usage (
    user_id     uuid        not null references auth.users (id) on delete cascade,
    month_start timestamptz not null,
    count       integer     not null default 0,
    primary key (user_id, month_start)
);

-- Atomically claim one generation. Returns the new count, or NULL if the user
-- is already at p_limit (so two simultaneous clicks cannot both get through).
create or replace function public.claim_generation(p_user_id uuid, p_month_start timestamptz, p_limit integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
    new_count integer;
begin
    insert into generation_usage (user_id, month_start, count)
    values (p_user_id, p_month_start, 1)
    on conflict (user_id, month_start)
        do update set count = generation_usage.count + 1
        where generation_usage.count < p_limit
    returning count into new_count;
    return new_count; -- NULL when the update was skipped (limit reached)
end;
$$;

-- Give a generation back (used when Gemini fails after the claim).
create or replace function public.release_generation(p_user_id uuid, p_month_start timestamptz)
returns void
language sql
security definer
set search_path = public
as $$
    update generation_usage
       set count = greatest(count - 1, 0)
     where user_id = p_user_id and month_start = p_month_start;
$$;

-- ---------------------------------------------------------------------------
-- Rate limiting shared across all Vercel instances (replaces in-memory Map)
-- ---------------------------------------------------------------------------
create table if not exists public.rate_limits (
    key          text        primary key,
    count        integer     not null,
    window_start timestamptz not null
);

-- Count one hit for p_key. Returns true if allowed within p_limit per p_window_seconds.
create or replace function public.hit_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
    current_count integer;
begin
    insert into rate_limits (key, count, window_start)
    values (p_key, 1, now())
    on conflict (key) do update set
        count        = case when rate_limits.window_start < now() - make_interval(secs => p_window_seconds)
                            then 1 else rate_limits.count + 1 end,
        window_start = case when rate_limits.window_start < now() - make_interval(secs => p_window_seconds)
                            then now() else rate_limits.window_start end
    returning count into current_count;
    return current_count <= p_limit;
end;
$$;

-- ---------------------------------------------------------------------------
-- PDF export sessions and server error logs (written by the API with the service key)
-- ---------------------------------------------------------------------------
create table if not exists public.user_sessions (
    id           uuid        primary key default gen_random_uuid(),
    name         text,
    email        text,
    phone        text,
    keywords     text,
    theme_name   text,
    collection   jsonb,
    pdf_exported boolean     default false,
    ip_address   text,
    user_agent   text,
    created_at   timestamptz default now()
);
create index if not exists user_sessions_email_created_idx on public.user_sessions (email, created_at);
create index if not exists user_sessions_ip_created_idx    on public.user_sessions (ip_address, created_at);

create table if not exists public.error_logs (
    id            uuid        primary key default gen_random_uuid(),
    error_type    text,
    error_message text,
    endpoint      text,
    request_body  jsonb,
    ip_address    text,
    created_at    timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- Row-level security
-- Server-only tables: RLS on with no policies = only the service key can touch them.
-- ---------------------------------------------------------------------------
alter table public.generation_usage enable row level security;
alter table public.rate_limits      enable row level security;
alter table public.user_sessions    enable row level security;
alter table public.error_logs       enable row level security;

-- The counter functions are for the server only.
revoke all on function public.claim_generation(uuid, timestamptz, integer) from public, anon, authenticated;
revoke all on function public.release_generation(uuid, timestamptz)        from public, anon, authenticated;
revoke all on function public.hit_rate_limit(text, integer, integer)       from public, anon, authenticated;

-- saved_collections is used from the browser: each user sees and changes only their own rows.
-- (user_id compared as text so this works whether the column is uuid or text.)
alter table public.saved_collections enable row level security;

drop policy if exists "Own collections: select" on public.saved_collections;
drop policy if exists "Own collections: insert" on public.saved_collections;
drop policy if exists "Own collections: update" on public.saved_collections;
drop policy if exists "Own collections: delete" on public.saved_collections;

create policy "Own collections: select" on public.saved_collections
    for select to authenticated using (auth.uid()::text = user_id::text);
create policy "Own collections: insert" on public.saved_collections
    for insert to authenticated with check (auth.uid()::text = user_id::text);
create policy "Own collections: update" on public.saved_collections
    for update to authenticated using (auth.uid()::text = user_id::text) with check (auth.uid()::text = user_id::text);
create policy "Own collections: delete" on public.saved_collections
    for delete to authenticated using (auth.uid()::text = user_id::text);
