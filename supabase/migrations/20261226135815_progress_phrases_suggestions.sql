-- Learner progress: one row per finished lesson or story.
create table public.completions (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('lesson', 'story')),
  item_id text not null check (char_length(item_id) between 1 and 80),
  completed_at timestamptz not null default now(),
  primary key (user_id, item_type, item_id)
);

-- Saved phrases. Deleted ones are kept as markers so other devices remove them too.
create table public.saved_phrases (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  twi text not null check (char_length(twi) between 1 and 1000),
  english text not null check (char_length(english) between 1 and 1000),
  category text not null default 'Everyday' check (char_length(category) <= 40),
  deleted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, twi)
);

-- Better translations people choose to send. Reviewed by hand in the dashboard:
-- set status to 'approved' or 'rejected'. Only approved rows are used for training.
create table public.translation_suggestions (
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references auth.users (id) on delete set null,
  direction text not null check (direction in ('tw-en', 'en-tw')),
  source_text text not null check (char_length(btrim(source_text)) between 1 and 1000),
  model_output text check (char_length(model_output) <= 2000),
  suggested_text text not null check (char_length(btrim(suggested_text)) between 1 and 1000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);
create index translation_suggestions_status_idx on public.translation_suggestions (status, created_at);
create index translation_suggestions_user_idx on public.translation_suggestions (user_id);

alter table public.completions enable row level security;
alter table public.saved_phrases enable row level security;
alter table public.translation_suggestions enable row level security;

revoke all on public.completions, public.saved_phrases, public.translation_suggestions from anon, authenticated;
grant select, insert, update, delete on public.completions, public.saved_phrases to authenticated;
-- Column grants: senders cannot set the status, the date or somebody else's user id.
grant insert (direction, source_text, model_output, suggested_text)
  on public.translation_suggestions to anon, authenticated;

create policy "Learners manage their own completions" on public.completions
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "Learners manage their own phrases" on public.saved_phrases
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "Anyone can send a suggestion" on public.translation_suggestions
  for insert to anon, authenticated
  with check (status = 'pending' and user_id is not distinct from (select auth.uid()));

-- Approved pairs in the shape the training script reads. Dashboard access only.
create view public.approved_pairs with (security_invoker = true) as
select distinct
  btrim(case when direction = 'tw-en' then source_text else suggested_text end) as twi,
  btrim(case when direction = 'tw-en' then suggested_text else source_text end) as english
from public.translation_suggestions
where status = 'approved';
revoke all on public.approved_pairs from anon, authenticated;
