-- English Trainer only; after both earlier migrations.
-- Moves the existing implementation without changing its body or application data.
begin;
alter function public.reserve_invitation(text) set schema cat_private;

create function public.reserve_invitation(invite_email text)
returns uuid language sql security invoker set search_path='' as $$
 select cat_private.reserve_invitation(invite_email);
$$;

revoke all on function cat_private.reserve_invitation(text) from public,anon,authenticated;
revoke all on function public.reserve_invitation(text) from public,anon,authenticated;
grant execute on function cat_private.reserve_invitation(text) to authenticated;
grant execute on function public.reserve_invitation(text) to authenticated;
-- cat_private must remain outside the Data API exposed schemas.
commit;
