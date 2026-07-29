-- Optional, anonymous feedback captured on the Delete Account flow.
-- Deliberately has NO user_id / FK to auth.users: it must survive the
-- account deletion it's collected alongside, so product can still see why
-- people left after the account (and everything tied to it) is gone.
-- Written only by the /api/delete-account server route via the service-role
-- client, which bypasses RLS — no client-side policies are needed or granted.
create table if not exists public.account_deletion_feedback (
  id uuid primary key default gen_random_uuid(),
  reason text,
  details text,
  created_at timestamptz not null default now()
);

alter table public.account_deletion_feedback enable row level security;
-- No select/insert/update/delete policies on purpose: this table is
-- write-only via the service-role key, never read or written from the
-- client with the anon/publishable key.
