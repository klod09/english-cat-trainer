import {test,expect,type Page} from '@playwright/test';
import type {StudyEvent} from '../../src/lib/domain';

const owner='10000000-0000-4000-8000-000000000001',other='10000000-0000-4000-8000-000000000002';
function event(name:string,user=owner,index=0):StudyEvent{return {id:crypto.randomUUID(),user,at:new Date(Date.parse('2026-10-19T10:00:00Z')+index).toISOString(),kind:'settings',name,goal:30,theme:'light',sound:false,motion:false};}
async function localEvents(page:Page){return page.evaluate(()=>new Promise<StudyEvent[]>((resolve,reject)=>{
 const request=indexedDB.open('cat-english-v1');request.onerror=()=>reject(request.error);request.onsuccess=()=>{const db=request.result,q=db.transaction('events').objectStore('events').getAll();q.onsuccess=()=>{resolve(q.result);db.close();};};
}));}
test('два устройства: большой журнал, офлайн, повторы, отзыв сессии и обрыв сети',async({page,browser},info)=>{
 test.skip(info.project.name!=='desktop','Один браузерный движок; мобильный интерфейс проверяется отдельно');test.setTimeout(240000);
 const remote=new Map<string,StudyEvent>();for(let i=0;i<1201;i++){const e=event(`Remote ${i}`,owner,i);remote.set(e.id,e);}const foreign=event('Private other user',other);remote.set(foreign.id,foreign);
 let revoked=false,failNextUpload=false;const batches:number[]=[],ranges:number[]=[];
 async function connect(target:Page){
  // Keep the periodic background timer out of this deterministic network-failure test.
  await target.addInitScript(()=>{const interval=window.setInterval.bind(window);window.setInterval=((handler:TimerHandler,delay?:number,...args:unknown[])=>delay===30000?0:interval(handler,delay,...args)) as typeof window.setInterval;});
  await target.route('http://127.0.0.1:54321/**',async route=>{
   const request=route.request(),url=new URL(request.url()),path=url.pathname;
   const reply=(body:unknown,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(body)});
   const user={id:owner,aud:'authenticated',role:'authenticated',email:'owner@example.com',email_confirmed_at:'2026-10-19T10:00:00Z',app_metadata:{},user_metadata:{},created_at:'2026-10-19T10:00:00Z'};
   if(path==='/auth/v1/token'){
    const exp=Math.floor(Date.now()/1000)+3600;
    const token=[{alg:'HS256',typ:'JWT'},{sub:owner,exp,aud:'authenticated',role:'authenticated'},'test'].map(value=>Buffer.from(typeof value==='string'?value:JSON.stringify(value)).toString('base64url')).join('.');
    return reply({access_token:token,refresh_token:'test-refresh',token_type:'bearer',expires_in:3600,expires_at:exp,user});
   }
   if(revoked)return reply({message:'Session revoked',code:'session_not_found'},401);
   if(path==='/auth/v1/user')return reply(user);
   if(path==='/rest/v1/sync_operations'){
    if(request.method()==='POST'){
     if(failNextUpload)return reply({message:'Simulated network outage'},503);
     const rows=request.postDataJSON();batches.push(rows.length);
     expect(request.headers().prefer).toContain('resolution=ignore-duplicates');
     for(const row of rows){expect(row.user_id).toBe(owner);expect(row.event.user).toBe(owner);if(!remote.has(row.id))remote.set(row.id,row.event);}
     return reply(null,201);
    }
    expect(url.searchParams.get('user_id')).toBe(`eq.${owner}`);
    const start=Number(url.searchParams.get('offset')??0),limit=Number(url.searchParams.get('limit')??500);ranges.push(start);
    return reply([...remote.values()].filter(e=>e.user===owner).sort((a,b)=>a.id.localeCompare(b.id)).slice(start,start+limit).map(event=>({event})));
   }
   throw Error('Unexpected local test API request: '+path);
  });
  await target.goto('/');await target.getByLabel('Электронная почта').fill('owner@example.com');await target.getByLabel('Пароль',{exact:true}).fill('test-password');await target.getByRole('button',{name:'Продолжить',exact:true}).click();
  await expect(target.getByRole('heading',{name:/Привет/})).toBeVisible();await target.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
  await expect(target.getByText('Сохранено в облаке',{exact:true})).toBeVisible({timeout:30000});
 }
 async function synchronize(target:Page){await target.bringToFront();await target.getByRole('button',{name:'Синхронизировать',exact:true}).click();await expect(target.getByText('Сохранено в облаке',{exact:true})).toBeVisible({timeout:60000});}
 async function changeName(target:Page,name:string){await target.bringToFront();await target.getByLabel('Как тебя зовут?').fill(name);await target.getByRole('button',{name:'Сохранить настройки'}).click();await expect(target.getByRole('alert')).toContainText('Настройки сохранены');}
 await connect(page);expect((await localEvents(page)).length).toBe(1201);expect(ranges).toEqual(expect.arrayContaining([0,500,1000]));
 const extra=Array.from({length:205},(_,i)=>event(`Local ${i}`,owner,2000+i));
 await page.locator('input[type=file]').setInputFiles({name:'large-own.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,user:owner,events:extra}))});await expect(page.getByRole('alert')).toContainText('объединена');await synchronize(page);
 expect((await localEvents(page)).length).toBe(1406);expect(Math.max(...batches)).toBeLessThanOrEqual(100);
 const peerContext=await browser.newContext();
 try{
  const peer=await peerContext.newPage();await connect(peer);expect((await localEvents(peer)).length).toBe(1406);
  await page.context().setOffline(true);await changeName(page,'Offline device');await changeName(peer,'Second device');await synchronize(peer);
  await page.bringToFront();await page.context().setOffline(false);await expect.poll(()=>[...remote.values()].some(e=>e.kind==='settings'&&e.name==='Offline device'),{timeout:60000}).toBe(true);await synchronize(page);await synchronize(peer);
  const expected=[...remote.values()].filter(e=>e.user===owner).map(e=>e.id).sort();
  expect((await localEvents(page)).map(e=>e.id).sort()).toEqual(expected);expect((await localEvents(peer)).map(e=>e.id).sort()).toEqual(expected);
  expect((await localEvents(page)).some(e=>e.user===other)).toBe(false);
  const count=remote.size;await synchronize(page);await synchronize(page);expect(remote.size).toBe(count);
  await changeName(page,'Pending revoked session');revoked=true;
  await page.getByRole('button',{name:'Синхронизировать',exact:true}).click();await expect(page.getByRole('alert')).toContainText('войдите повторно');expect(remote.size).toBe(count);
  revoked=false;await synchronize(page);expect(remote.size).toBe(count+1);
  await changeName(page,'Pending network retry');failNextUpload=true;
  await page.getByRole('button',{name:'Синхронизировать',exact:true}).click();await expect(page.getByText('Синхронизация не завершена',{exact:true})).toBeVisible();expect(remote.size).toBe(count+1);
  failNextUpload=false;await synchronize(page);expect(remote.size).toBe(count+2);
 }finally{await peerContext.close();}
});
