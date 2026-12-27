-- Also record finished conversations ('talk') and the days a learner practised ('day', id like 2026-12-27).
alter table public.completions drop constraint completions_item_type_check;
alter table public.completions add constraint completions_item_type_check
  check (item_type in ('lesson', 'story', 'talk', 'day'));
