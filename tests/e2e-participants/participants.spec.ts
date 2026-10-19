import {test,expect,type Page} from '@playwright/test';

const ownId='10000000-0000-4000-8000-000000000001',friendId='10000000-0000-4000-8000-000000000002';
const invitationId='20000000-0000-4000-8000-000000000001';
async function setup(page:Page,admin=true){
 const directory=[{id:ownId,name:'Рыжик',role:admin?'admin':'learner',avatar:'cat'},{id:friendId,name:'Мурка',role:'learner',avatar:'love'}];
 const invitations=[{id:invitationId,email:'pending@example.com',expires_at:'2099-01-01T00:00:00Z',accepted_by:null}];
 const user={id:ownId,aud:'authenticated',role:'authenticated',email:'owner@example.com',email_confirmed_at:'2026-10-19T10:00:00Z',app_metadata:{},user_metadata:{},created_at:'2026-10-19T10:00:00Z'};
 const exp=Math.floor(Date.now()/1000)+3600;
 const token=[{alg:'HS256',typ:'JWT'},{sub:ownId,exp,aud:'authenticated',role:'authenticated'},'test'].map(part=>Buffer.from(typeof part==='string'?part:JSON.stringify(part)).toString('base64url')).join('.');
 const calls:{path:string;body:any}[]=[];
 let fail=false;
 await page.route('http://127.0.0.1:54321/**',async route=>{
  const path=new URL(route.request().url()).pathname;
  const body=route.request().postDataJSON();calls.push({path,body});
  const reply=(json:unknown,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(json)});
  if(path==='/auth/v1/token')return reply({access_token:token,refresh_token:'test-refresh',token_type:'bearer',expires_in:3600,expires_at:exp,user});
  if(path==='/auth/v1/user')return reply(user);
  if(path==='/rest/v1/rpc/cat_participants')return fail?reply({message:'unavailable'},500):reply(directory);
  if(path==='/rest/v1/invitations')return reply(invitations);
  if(path==='/rest/v1/rpc/cat_cancel_invitation'){
   expect(body).toEqual({invitation_id:invitationId});invitations[0].expires_at='2020-01-01T00:00:00Z';return reply(true);
  }
  if(path==='/rest/v1/rpc/cat_update_profile'){
   expect(Object.keys(body).sort()).toEqual(['profile_avatar','profile_name']);
   directory[0].name=body.profile_name;directory[0].avatar=body.profile_avatar;return reply(null);
  }
  if(path==='/functions/v1/cat-invite'){
   const newId='10000000-0000-4000-8000-000000000003';
   directory.push({id:newId,name:'Друг',role:'learner',avatar:'cat'});
   return reply({sent:true});
  }
  if(path==='/rest/v1/sync_operations')return reply([]);
  throw Error('Unexpected test API request: '+path);
 });
 await page.goto('/');
 await page.getByLabel('Электронная почта').fill(user.email);await page.getByLabel('Пароль',{exact:true}).fill('test-password');
 await page.getByRole('button',{name:'Продолжить',exact:true}).click();
 await expect(page.getByRole('heading',{name:/Привет/})).toBeVisible();
 await page.getByRole('button',{name:'Участники',exact:true}).filter({visible:true}).click();
 await expect(page.getByRole('heading',{name:'Мурка',exact:true})).toBeVisible();
 return {calls,setFailure:(value:boolean)=>{fail=value;}};
}

test('диагностика озвучивания показывает ошибку и проверяет системный выбор',async({page})=>{
 await page.addInitScript(()=>{
  const state={calls:[] as {voice?:string;lang:string}[],cancelled:0};
  Object.assign(window,{speechTest:state});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {text:string;voice?:{voiceURI:string};lang='';onstart?:()=>void;onerror?:(e:{error:string})=>void;constructor(text:string){this.text=text;}}});
  Object.defineProperty(window,'speechSynthesis',{value:{speaking:false,pending:false,paused:false,
   getVoices:()=>[{name:'English local',voiceURI:'local',lang:'en-GB',localService:true}],
   addEventListener(){},removeEventListener(){},resume(){},cancel(){state.cancelled++;},
   speak(u:{voice?:{voiceURI:string};lang:string;onstart?:()=>void;onerror?:(e:{error:string})=>void}){
    state.calls.push({voice:u.voice?.voiceURI,lang:u.lang});if(u.voice)u.onerror?.({error:'synthesis-unavailable'});else u.onstart?.();
   },
  }});
 });
 await setup(page);await page.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
 await page.getByRole('button',{name:'Проверить звук',exact:true}).click();await expect(page.getByRole('alert')).toContainText('synthesis-unavailable');
 await page.getByRole('button',{name:'Проверить системный выбор',exact:true}).click();await expect(page.getByRole('alert')).toContainText('начал озвучивание');
 expect(await page.evaluate(()=>(window as unknown as {speechTest:unknown}).speechTest)).toEqual({calls:[{voice:'local',lang:'en-GB'},{lang:'en-US'}],cancelled:0});
});

test('администратор меняет аватар, отменяет резерв и приглашает нового участника',async({page},testInfo)=>{
 const {calls}=await setup(page);
 await expect(page.getByText('Все три места заняты или зарезервированы.')).toBeVisible();
 await expect(page.getByRole('button',{name:'Отправить приглашение',exact:true})).toBeDisabled();
 await page.getByLabel('Имя для участников').fill('  Персик  ');await page.getByRole('radio',{name:'Тигрёнок'}).check();
 await page.getByRole('button',{name:'Сохранить общий профиль'}).click();
 await expect(page.getByRole('heading',{name:'Персик',exact:true})).toBeVisible();
 await expect(page.getByLabel('Тигрёнок',{exact:true}).first()).toBeVisible();
 await page.getByRole('button',{name:'Отменить приглашение pending@example.com'}).click();
 await expect(page.getByText('Не действует',{exact:true})).toBeVisible();
 await page.getByLabel('Email нового участника').fill(' New@Example.com ');
 await page.getByRole('button',{name:'Отправить приглашение',exact:true}).click();
 await expect(page.getByRole('status').filter({hasText:'Отправка приглашения подтверждена'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Друг',exact:true})).toBeVisible();
 expect(calls.find(call=>call.path==='/functions/v1/cat-invite')?.body).toEqual({email:'new@example.com'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:testInfo.outputPath('participants.png'),fullPage:true});
});

test('участник не видит приглашения и почту, офлайн данные списка скрываются',async({page,context})=>{
 const {calls}=await setup(page,false);
 await expect(page.getByText('Приглашениями управляет администратор.',{exact:false})).toBeVisible();
 await expect(page.getByText('pending@example.com')).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Отправить приглашение',exact:true})).toHaveCount(0);
 expect(calls.some(call=>call.path==='/rest/v1/invitations')).toBe(false);
 await context.setOffline(true);
 await expect(page.getByRole('heading',{name:'Участники доступны с интернетом'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Мурка',exact:true})).toHaveCount(0);
 await context.setOffline(false);
 await expect(page.getByRole('heading',{name:'Мурка',exact:true})).toBeVisible();
});

test('ошибка загрузки не выдаётся за пустой список и позволяет повторить запрос',async({page})=>{
 const {setFailure}=await setup(page);setFailure(true);
 await page.getByRole('button',{name:'Обновить список'}).click();
 await expect(page.getByRole('alert')).toContainText('Не удалось загрузить участников');
 await expect(page.getByRole('heading',{name:'Мурка',exact:true})).toHaveCount(0);
 setFailure(false);await page.getByRole('button',{name:'Обновить список'}).click();
 await expect(page.getByRole('heading',{name:'Мурка',exact:true})).toBeVisible();
});
