import {PGlite} from '@electric-sql/pglite';
import {readFileSync} from 'node:fs';
import {afterAll,beforeAll,expect,it} from 'vitest';

const admin='00000000-0000-0000-0000-000000000001';
const learner='00000000-0000-0000-0000-000000000002';
const invited='00000000-0000-0000-0000-000000000003';
const stranger='00000000-0000-0000-0000-000000000004';
let db:PGlite;
let reservation:string;
async function asUser(id:string,role='authenticated'){
 await db.exec(`reset role;set role ${role};select set_config('request.jwt.claim.sub','${id}',false);`);
}
beforeAll(async()=>{
 db=new PGlite();
 await db.exec(`create role anon;create role authenticated;create schema auth;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth to authenticated;grant execute on function auth.uid() to authenticated;`);
 await db.exec(readFileSync('supabase/migrations/001_cat_edition.sql','utf8'));
 await db.exec(readFileSync('supabase/migrations/20261019150128_participant_directory.sql','utf8'));
 await db.query('insert into auth.users values($1,$2,now())',[admin,'owner@example.com']);
 await asUser(admin);await db.query("select public.reserve_invitation('learner@example.com')");
 await db.exec('reset role');
 await db.query('insert into auth.users values($1,$2,null)',[learner,'learner@example.com']);
 await asUser(admin);
 const result=await db.query<{id:string}>("select public.reserve_invitation('invited@example.com') as id");
 reservation=result.rows[0].id;
 await db.exec('reset role');
 await db.exec(readFileSync('supabase/migrations/20261019175329_private_invitation_reservation.sql','utf8'));
},20000);
afterAll(async()=>{await db?.close();});

it('выдаёт только четыре общих поля допущенным участникам, сохраняя RLS таблиц',async()=>{
 await asUser(learner);
 const directory=await db.query('select * from public.cat_participants()');
 expect(directory.rows).toHaveLength(2);
 expect(Object.keys(directory.rows[0]).sort()).toEqual(['avatar','id','name','role']);
 expect((await db.query('select * from public.profiles')).rows).toHaveLength(1);
 expect((await db.query('select * from public.invitations')).rows).toHaveLength(0);
 expect((await db.query('select * from public.sync_operations')).rows).toHaveLength(0);
 await expect(db.query('select * from auth.users')).rejects.toThrow();
});

it('закрывает все RPC и их внутренние реализации для anon',async()=>{
 await asUser('', 'anon');
 for(const sql of [
  'select * from public.cat_participants()',
  "select public.cat_update_profile('X','cat')",
  `select public.cat_cancel_invitation('${reservation}')`,
  'select * from cat_private.participants()',
  "select public.reserve_invitation('blocked@example.com')",
  "select cat_private.reserve_invitation('blocked@example.com')",
 ])await expect(db.query(sql)).rejects.toThrow();
});

it('не доверяет одной роли authenticated без членства в приложении',async()=>{
 await asUser(stranger);
 await expect(db.query('select * from public.cat_participants()')).rejects.toThrow('участника');
 await expect(db.query("select public.cat_update_profile('Stranger','cat')")).rejects.toThrow('участника');
 await expect(db.query('select public.cat_cancel_invitation($1)',[reservation])).rejects.toThrow('администратора');
 await expect(db.query("select public.reserve_invitation('blocked@example.com')")).rejects.toThrow('администратора');
 await expect(db.query("select cat_private.reserve_invitation('blocked@example.com')")).rejects.toThrow('администратора');
 await asUser('');
 await expect(db.query('select * from public.cat_participants()')).rejects.toThrow('участника');
});

it('редактирует только собственные имя и аватар, без смены UUID и роли',async()=>{
 await asUser(learner);
 await db.query("select public.cat_update_profile('  Мурка  ','love')");
 const own=await db.query('select id,name,role,avatar from public.profiles');
 expect(own.rows).toEqual([{id:learner,name:'Мурка',role:'learner',avatar:'love'}]);
 const all=await db.query<{id:string;name:string;avatar:string}>('select * from public.cat_participants()');
 expect(all.rows.find(p=>p.id===admin)).toMatchObject({name:'Друг',avatar:'cat'});
 await expect(db.query("update public.profiles set role='admin' where id=$1",[learner])).rejects.toThrow();
 await expect(db.query("update public.profiles set name='Hijacked' where id=$1",[admin])).rejects.toThrow();
});

it('проверяет имена и аватары на сервере, даже при обходе формы',async()=>{
 await asUser(learner);
 for(const [name,avatar] of [['','cat'],['   ','cat'],['x'.repeat(41),'cat'],['Name','https://evil.example/avatar.svg'],['Name','unknown'],[null,'cat'],['Name',null]]){
  await expect(db.query('select public.cat_update_profile($1,$2)',[name,avatar])).rejects.toThrow();
 }
 expect((await db.query<{name:string}>('select name from public.profiles')).rows[0].name).toBe('Мурка');
});

it('не разрешает участнику отменять приглашения, а неподтверждённому администратору — управлять ими',async()=>{
 await asUser(learner);
 await expect(db.query('select public.cat_cancel_invitation($1)',[reservation])).rejects.toThrow('администратора');
 await db.exec('reset role');await db.query('update auth.users set email_confirmed_at=null where id=$1',[admin]);
 await asUser(admin);
 await expect(db.query('select public.cat_cancel_invitation($1)',[reservation])).rejects.toThrow('подтверждённый');
 await expect(db.query("select public.reserve_invitation('blocked@example.com')")).rejects.toThrow('подтверждённый');
 await db.exec('reset role');await db.query('update auth.users set email_confirmed_at=now() where id=$1',[admin]);
});

it('не превращает отмену приглашения в удаление существующего аккаунта',async()=>{
 await asUser(admin);
 const accepted=await db.query<{id:string}>('select id from public.invitations where accepted_by=$1',[learner]);
 await expect(db.query('select public.cat_cancel_invitation($1)',[accepted.rows[0].id])).rejects.toThrow('уже зарегистрирован');
 expect((await db.query('select * from public.cat_participants()')).rows).toHaveLength(2);
});

it('публичные RPC работают без повышения прав, приватные функции ограничены и фиксируют search_path',async()=>{
 await db.exec('reset role');
 const functions=await db.query<{nspname:string;proname:string;prosecdef:boolean;proconfig:string[];anonymous:boolean}>(`
 select n.nspname,p.proname,p.prosecdef,p.proconfig,has_function_privilege('anon',p.oid,'execute') as anonymous
 from pg_proc p join pg_namespace n on n.oid=p.pronamespace
 where n.nspname='cat_private' or (n.nspname='public' and p.proname in ('cat_participants','cat_update_profile','cat_cancel_invitation','reserve_invitation'))`);
 expect(functions.rows).toHaveLength(8);
 for(const row of functions.rows){
  expect(row.anonymous).toBe(false);
  expect(row.prosecdef).toBe(row.nspname==='cat_private');
  expect(row.proconfig).toContain('search_path=""');
 }
});

it('после переноса сохраняет аккаунты, резерв и проверки привилегированного резервирования',async()=>{
 await asUser(learner);
 await expect(db.query("select public.reserve_invitation('blocked@example.com')")).rejects.toThrow('администратора');
 await asUser(admin);
 expect((await db.query<{id:string}>("select public.reserve_invitation('invited@example.com') as id")).rows[0].id).toBe(reservation);
 for(const email of ['',null,'invalid'])await expect(db.query('select public.reserve_invitation($1)',[email])).rejects.toThrow('почту');
 expect((await db.query('select * from public.cat_participants()')).rows).toHaveLength(2);
 await db.exec('reset role');
 expect((await db.query('select * from auth.users')).rows).toHaveLength(2);
 expect((await db.query('select * from public.invitations')).rows).toHaveLength(2);
 const exposed=await db.query(`select p.proname from pg_proc p join pg_namespace n on n.oid=p.pronamespace
 where n.nspname='public' and p.prosecdef and has_function_privilege('authenticated',p.oid,'execute')`);
 expect(exposed.rows).toEqual([]);
});

it('отмена освобождает место, блокирует регистрацию по старому резерву и допускает новое приглашение',async()=>{
 await asUser(admin);
 await expect(db.query("select public.reserve_invitation('new@example.com')")).rejects.toThrow('три места');
 expect((await db.query<{cancelled:boolean}>('select public.cat_cancel_invitation($1) as cancelled',[reservation])).rows[0].cancelled).toBe(true);
 expect((await db.query<{cancelled:boolean}>('select public.cat_cancel_invitation($1) as cancelled',[reservation])).rows[0].cancelled).toBe(false);
 await db.exec('reset role');
 await expect(db.query('insert into auth.users values($1,$2,now())',[invited,'invited@example.com'])).rejects.toThrow('приглашению');
 await asUser(admin);await db.query("select public.reserve_invitation('invited@example.com')");
 const renewed=await db.query<{expires_at:Date}>('select expires_at from public.invitations where id=$1',[reservation]);
 expect(new Date(renewed.rows[0].expires_at).getTime()).toBeGreaterThan(Date.now());
 await db.exec('reset role');await db.query('insert into auth.users values($1,$2,now())',[invited,'invited@example.com']);
 await asUser(admin);
 expect((await db.query('select * from public.cat_participants()')).rows).toHaveLength(3);
 await expect(db.query("select public.reserve_invitation('fourth@example.com')")).rejects.toThrow('три места');
});
