-- Lets a signed-in learner delete their own account. Progress and phrases go with it
-- (on delete cascade). Approved suggestions stay for training, without a link to the person;
-- their other suggestions are deleted.
create function public.delete_my_account() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
begin
  if me is null then
    raise exception 'Not signed in' using errcode = '42501';
  end if;
  delete from public.translation_suggestions where user_id = me and status <> 'approved';
  delete from auth.users where id = me;
end;
$$;
revoke all on function public.delete_my_account() from public, anon, authenticated;
grant execute on function public.delete_my_account() to authenticated;
