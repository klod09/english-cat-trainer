import {test,expect,type Page} from '@playwright/test';
import type {StudyEvent} from '../../src/lib/domain';
const original:StudyEvent={id:'10000000-0000-4000-8000-000000000001',user:'local-learner',at:'2026-10-19T10:00:00.000Z',kind:'settings',name:'Старый прогресс',goal:30,theme:'light',sound:false,motion:false};
async function seedOld(page:Page,hold=false){
 const handler=async(route:any)=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Local storage test</title>'});
 await page.route('http://127.0.0.1:4173/',handler);await page.goto('/');
 await page.evaluate(async({event,hold})=>{
  await new Promise<void>((resolve,reject)=>{
   const request=indexedDB.open('cat-english-v1',1);
   request.onupgradeneeded=()=>{request.result.createObjectStore('events',{keyPath:'id'}).createIndex('user','user');request.result.createObjectStore('sources');};
   request.onerror=()=>reject(request.error);
   request.onsuccess=()=>{const db=request.result,tx=db.transaction('events','readwrite');tx.objectStore('events').put(event);tx.oncomplete=()=>{if(hold)(window as any).__legacyDb=db;else db.close();localStorage.setItem('cat-local-started','yes');resolve();};};
  });
 },{event:original,hold});
 await page.unroute('http://127.0.0.1:4173/',handler);
}
async function allEvents(page:Page){return page.evaluate(()=>new Promise<StudyEvent[]>((resolve,reject)=>{
 const request=indexedDB.open('cat-english-v1');request.onerror=()=>reject(request.error);request.onsuccess=()=>{const db=request.result,q=db.transaction('events').objectStore('events').getAll();q.onsuccess=()=>{resolve(q.result);db.close();};};
}));}
test('обновление IndexedDB сохраняет старые события и добавляет отдельные черновики',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Проверка механизма IndexedDB в настольном Chromium');
 await seedOld(page);await page.reload();await expect(page.getByRole('heading',{name:/Старый прогресс/})).toBeVisible();
 expect(await allEvents(page)).toEqual([original]);
 await page.getByRole('button',{name:'Свободная практика',exact:true}).click();await page.getByLabel('Черновик на английском').fill('A new draft.');
 await expect(page.getByRole('status')).toContainText('Черновик сохранён');expect(await allEvents(page)).toEqual([original]);
});
test('старая вкладка блокирует обновление с понятным сообщением, без удаления данных',async({page,context},info)=>{
 test.skip(info.project.name!=='desktop');await seedOld(page,true);const next=await context.newPage();await next.goto('/');
 await expect(next.getByRole('alert')).toContainText('закрой другие вкладки');
 await page.evaluate(()=>(window as any).__legacyDb.close());await expect(next.getByRole('heading',{name:/Старый прогресс/})).toBeVisible();
 expect(await allEvents(next)).toEqual([original]);
});
test('конфликт импорта откатывает всю транзакцию и не выдаёт необработанную ошибку',async({page},info)=>{
 test.skip(info.project.name!=='desktop');const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await seedOld(page);await page.reload();await page.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
 const fresh={...original,id:crypto.randomUUID(),name:'Не должен сохраниться'},conflict={...original,name:'Подмена'};
 await page.locator('input[type=file]').setInputFiles({name:'conflict.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,user:original.user,events:[fresh,conflict]}))});
 await expect(page.getByRole('alert')).toContainText('Конфликт неизменяемой записи');expect(await allEvents(page)).toEqual([original]);expect(errors).toEqual([]);
});
