-- Только для НОВОГО проекта English Trainer. Не применять к family-budget/kinodom.
begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 name text not null default 'Друг' check(length(name)<=40),
 role text not null check(role in ('admin','learner')),
 created_at timestamptz not null default now()
);
create table public.invitations (
 id uuid primary key default gen_random_uuid(), email text not null unique check(email=lower(trim(email)) and email like '%@%'),
 invited_by uuid not null references public.profiles(id),
 expires_at timestamptz not null default now()+interval '7 days',
 accepted_by uuid unique references auth.users(id), created_at timestamptz not null default now()
);
create function public.cat_admit_user() returns trigger language plpgsql security definer set search_path='' as $$
declare invitation uuid; admin_exists boolean;
begin
 perform pg_advisory_xact_lock(791204);
 select exists(select 1 from public.profiles) into admin_exists;
 if (select count(*) from public.profiles)>=3 then raise exception 'Максимум три пользователя'; end if;
 if admin_exists then
  select id into invitation from public.invitations where email=lower(trim(new.email)) and accepted_by is null and expires_at>now() for update;
  if invitation is null then raise exception 'Регистрация только по приглашению администратора';end if;
 end if;
 insert into public.profiles(id,name,role) values(new.id,'Друг',case when admin_exists then 'learner' else 'admin' end);
 if invitation is not null then update public.invitations set accepted_by=new.id where id=invitation;end if;
 return new;
end $$;
-- AFTER: внешние ключи уже видят новую строку auth.users; всё в одной транзакции.
create trigger cat_new_user after insert on auth.users for each row execute function public.cat_admit_user();
create function public.reserve_invitation(invite_email text) returns uuid language plpgsql security definer set search_path='' as $$
declare e text:=lower(trim(invite_email)); result uuid;
begin
 perform pg_advisory_xact_lock(791204);
 if not exists(select 1 from public.profiles p join auth.users u on u.id=p.id where p.id=auth.uid() and p.role='admin' and u.email_confirmed_at is not null) then raise exception 'Нужен подтверждённый аккаунт администратора';end if;
 if e is null or length(e)>254 or e !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then raise exception 'Проверьте почту';end if;
 if exists(select 1 from auth.users where lower(email)=e) then raise exception 'Пользователь уже зарегистрирован';end if;
 if exists(select 1 from public.invitations where email=e and accepted_by is null and expires_at>now()) then select id into result from public.invitations where email=e;return result;end if;
 if (select count(*) from public.profiles)+(select count(*) from public.invitations where accepted_by is null and expires_at>now())>=3 then raise exception 'Все три места заняты или зарезервированы';end if;
 insert into public.invitations(email,invited_by) values(e,auth.uid()) on conflict(email) do update set invited_by=auth.uid(),expires_at=now()+interval '7 days',accepted_by=null returning id into result;
 return result;
end $$;
revoke all on function public.cat_admit_user() from public,anon,authenticated;
revoke all on function public.reserve_invitation(text) from public,anon;
grant execute on function public.reserve_invitation(text) to authenticated;
alter table public.profiles enable row level security;
alter table public.invitations enable row level security;
create policy own_profile on public.profiles for select to authenticated using(id=auth.uid());
-- Имена и прогресс других пользователей через клиент недоступны.
create policy own_invitations on public.invitations for select to authenticated using(invited_by=auth.uid());
grant select on public.profiles,public.invitations to authenticated;
revoke insert,update,delete on public.profiles,public.invitations from anon,authenticated;
create table public.levels(id text primary key check(id in('A1','A2','B1','B2')),name text not null,position integer not null unique);
create table public.sections(id text primary key,level_id text not null references public.levels(id),title text not null,position integer not null,unique(level_id,position));
create table public.modules(id text primary key,section_id text not null references public.sections(id),title text not null,position integer not null,unique(section_id,position));
create table public.lessons(id text primary key,module_id text not null references public.modules(id),title text not null,position integer not null,checkpoint boolean not null default false,unique(module_id,position));
create table public.lesson_steps(id text primary key,lesson_id text not null references public.lessons(id) on delete cascade,position integer not null,body jsonb not null,unique(lesson_id,position));
create table public.exercises(id text primary key,lesson_id text not null references public.lessons(id),kind text not null,body jsonb not null);
create table public.content_sources(id text primary key,url text not null,license text not null,attribution text not null,checked_at timestamptz);
create table public.vocabulary(id text primary key,word text not null unique,translation text,ipa text,source_id text references public.content_sources(id));
-- Личный журнал — источник синхронизации. Записи неизменяемы, UUID обеспечивает повторяемость.
create table public.sync_operations(
 id uuid primary key,user_id uuid not null references public.profiles(id) on delete cascade,
 event jsonb not null check(coalesce(jsonb_typeof(event)='object' and event->>'user'=user_id::text and event->>'id'=id::text and event->>'kind' in('lesson','word','settings'),false)),
 received_at timestamptz not null default now(),check(octet_length(event::text)<=65536)
);
create index sync_operations_user_id on public.sync_operations(user_id,id);
alter table public.sync_operations enable row level security;
create policy own_operations_select on public.sync_operations for select to authenticated using(user_id=auth.uid());
create policy own_operations_insert on public.sync_operations for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from public.profiles where id=auth.uid()));
grant select,insert on public.sync_operations to authenticated;
revoke update,delete on public.sync_operations from anon,authenticated;
-- Подготовленные нормализованные проекции для последующего расширения аналитики.
create table public.user_vocabulary(user_id uuid references public.profiles(id) on delete cascade,word text not null,body jsonb not null default '{}',primary key(user_id,word));
create table public.user_progress(user_id uuid references public.profiles(id) on delete cascade,lesson_id text not null,score numeric not null check(score between 0 and 1),primary key(user_id,lesson_id));
create table public.exercise_attempts(id uuid primary key,user_id uuid not null references public.profiles(id) on delete cascade,body jsonb not null);
create table public.study_sessions(id uuid primary key,user_id uuid not null references public.profiles(id) on delete cascade,started_at timestamptz not null,seconds integer not null check(seconds>=0));
create table public.review_schedule(user_id uuid references public.profiles(id) on delete cascade,word text not null,due_at timestamptz not null,body jsonb not null,primary key(user_id,word));
create table public.achievements(id text primary key,title text not null,condition jsonb not null);
create table public.user_achievements(user_id uuid references public.profiles(id) on delete cascade,achievement_id text references public.achievements(id),earned_at timestamptz not null default now(),primary key(user_id,achievement_id));
do $$declare t text;begin
 foreach t in array array['levels','sections','modules','lessons','lesson_steps','exercises','content_sources','vocabulary','achievements'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('create policy read_content on public.%I for select to authenticated using (true)',t);
  execute format('grant select on public.%I to authenticated',t);
 end loop;
 foreach t in array array['user_vocabulary','user_progress','exercise_attempts','study_sessions','review_schedule','user_achievements'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('create policy own_data on public.%I for select to authenticated using (user_id=auth.uid())',t);
  execute format('grant select on public.%I to authenticated',t);
  execute format('create index on public.%I(user_id)',t);
 end loop;
end $$;
insert into public.levels values('A1','Beginner',1),('A2','Elementary',2),('B1','Intermediate',3),('B2','Upper-Intermediate',4);
commit;
