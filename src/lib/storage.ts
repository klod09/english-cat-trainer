import { openDB } from 'idb';
import { eventSchema, type StudyEvent } from './domain';
import {draftSchema,type PracticeDraft} from './free-practice';
let storageMessage='';
export function storageStatus(){return storageMessage;}
function announce(message:string){storageMessage=message;if(typeof window!=='undefined')window.dispatchEvent(new Event('cat-storage-status'));}
const db=openDB('cat-english-v1',2,{
 upgrade(db,oldVersion){if(oldVersion<1){db.createObjectStore('events',{keyPath:'id'}).createIndex('user','user');db.createObjectStore('sources');}if(oldVersion<2)db.createObjectStore('drafts',{keyPath:['user','lesson']}).createIndex('user','user');},
 blocked(){announce('Чтобы обновить локальное хранилище, закрой другие вкладки Cat Edition. Прогресс не удаляется.');},
 blocking(){void db.then(database=>database.close());announce('Хранилище обновилось в другой вкладке. Перезагрузи эту вкладку перед продолжением.');},
 terminated(){announce('Браузер закрыл локальное хранилище. Перезагрузи приложение; при повторении сохрани резервную копию.');},
});
void db.then(()=>{if(storageMessage)announce('');}).catch(()=>{announce('Не удалось открыть локальное хранилище. Проверь доступное место и настройки браузера.');});
export async function readEvents(user:string):Promise<StudyEvent[]>{return (await(await db).getAllFromIndex('events','user',user)).map(e=>eventSchema.parse(e));}
export async function saveEvents(events:StudyEvent[]){
 const parsed=events.map(event=>eventSchema.parse(event));
 const tx=(await db).transaction('events','readwrite');
 try{
  // Queue reads together: a large replay must not wait for one round trip per event.
  const existing=await Promise.all(parsed.map(event=>tx.store.get(event.id)));
  const fresh=new Map<string,StudyEvent>();
  parsed.forEach((event,index)=>{
   const previous=existing[index]??fresh.get(event.id);
   if(previous&&JSON.stringify(previous)!==JSON.stringify(event))throw Error('Конфликт неизменяемой записи '+event.id);
   if(!previous)fresh.set(event.id,event);
  });
  await Promise.all([...fresh.values()].map(event=>tx.store.put(event)));await tx.done;
 }
 catch(error){try{tx.abort();}catch{/* The transaction may already be aborted by IndexedDB. */}await tx.done.catch(()=>{});throw error;}
}
export async function cachedSource(key:string,value?:unknown){const database=await db;if(value!==undefined)await database.put('sources',value,key);return database.get('sources',key);}
export async function readDraft(user:string,lesson:string):Promise<PracticeDraft|undefined>{const data=await(await db).get('drafts',[user,lesson]);return data?draftSchema.parse(data):undefined;}
export async function saveDraft(data:PracticeDraft){const draft=draftSchema.parse(data);await(await db).put('drafts',draft);}
