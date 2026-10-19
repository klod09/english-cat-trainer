import { openDB } from 'idb';
import { eventSchema, type StudyEvent } from './domain';
const db=openDB('cat-english-v1',1,{upgrade(db){db.createObjectStore('events',{keyPath:'id'}).createIndex('user','user');db.createObjectStore('sources');}});
export async function readEvents(user:string):Promise<StudyEvent[]>{return (await(await db).getAllFromIndex('events','user',user)).map(e=>eventSchema.parse(e));}
export async function saveEvents(events:StudyEvent[]){const tx=(await db).transaction('events','readwrite');for(const e of events){const parsed=eventSchema.parse(e);const existing=await tx.store.get(parsed.id);if(existing&&JSON.stringify(existing)!==JSON.stringify(parsed)){tx.abort();throw Error('Конфликт неизменяемой записи '+parsed.id);}await tx.store.put(parsed);}await tx.done;}
export async function cachedSource(key:string,value?:unknown){const database=await db;if(value!==undefined)await database.put('sources',value,key);return database.get('sources',key);}
