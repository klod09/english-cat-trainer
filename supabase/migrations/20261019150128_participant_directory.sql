-- Только отдельный проект English Trainer, после 001_cat_edition.sql.
begin;
alter table public.profiles add column avatar text not null default 'cat'
 check (avatar in ('cat','happy','love','cool','sleepy','tiger'));

-- Привилегированные реализации не входят в exposed schemas Data API.
create schema if not exists cat_private;
revoke all on schema cat_private from public, anon;
grant usage on schema cat_private to authenticated;

create function cat_private.participants()
returns table(id uuid, name text, role text, avatar text)
language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.profiles p where p.id=auth.uid()) then
  raise exception 'Войдите в аккаунт участника';
 end if;
 -- Намеренный доступ только к четырём общим полям; без auth.users и прогресса.
 return query select p.id,p.name,p.role,p.avatar from public.profiles p
 order by p.created_at,p.id;
end $$;

create function cat_private.update_profile(profile_name text, profile_avatar text)
returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.profiles p where p.id=auth.uid()) then
  raise exception 'Войдите в аккаунт участника';
 end if;
 if profile_name is null or length(trim(profile_name)) not between 1 and 40 then
  raise exception 'Имя должно содержать от 1 до 40 символов';
 end if;
 if profile_avatar is null or profile_avatar not in ('cat','happy','love','cool','sleepy','tiger') then
  raise exception 'Выберите аватар из списка';
 end if;
 -- UUID и роль не принимаются от клиента и никогда не изменяются.
 update public.profiles set name=trim(profile_name),avatar=profile_avatar where id=auth.uid();
end $$;

create function cat_private.cancel_invitation(invitation_id uuid)
returns boolean language plpgsql security definer set search_path='' as $$
declare changed integer;
begin
 -- Тот же замок, что у регистрации и резервирования трёх мест.
 perform pg_advisory_xact_lock(791204);
 if auth.uid() is null or not exists(
  select 1 from public.profiles p join auth.users u on u.id=p.id
  where p.id=auth.uid() and p.role='admin' and u.email_confirmed_at is not null
 ) then raise exception 'Нужен подтверждённый аккаунт администратора';end if;
 if exists(select 1 from public.invitations i where i.id=invitation_id and i.accepted_by is not null) then
  raise exception 'Участник уже зарегистрирован; отмена приглашения не удаляет аккаунт';
 end if;
 update public.invitations i set expires_at=now()
 where i.id=invitation_id and i.invited_by=auth.uid() and i.accepted_by is null and i.expires_at>now();
 get diagnostics changed=row_count;
 return changed=1;
end $$;

-- Публичные RPC не повышают права; проверки находятся внутри закрытых реализаций.
create function public.cat_participants()
returns table(id uuid, name text, role text, avatar text)
language sql stable security invoker set search_path='' as $$
 select * from cat_private.participants();
$$;
create function public.cat_update_profile(profile_name text, profile_avatar text)
returns void language sql security invoker set search_path='' as $$
 select cat_private.update_profile(profile_name,profile_avatar);
$$;
create function public.cat_cancel_invitation(invitation_id uuid)
returns boolean language sql security invoker set search_path='' as $$
 select cat_private.cancel_invitation(invitation_id);
$$;

revoke all on function cat_private.participants(),cat_private.update_profile(text,text),cat_private.cancel_invitation(uuid) from public,anon,authenticated;
revoke all on function public.cat_participants(),public.cat_update_profile(text,text),public.cat_cancel_invitation(uuid) from public,anon,authenticated;
grant execute on function cat_private.participants(),cat_private.update_profile(text,text),cat_private.cancel_invitation(uuid) to authenticated;
grant execute on function public.cat_participants(),public.cat_update_profile(text,text),public.cat_cancel_invitation(uuid) to authenticated;
-- Политики own_profile / own_operations и запрет прямой записи сохранены.
commit;
