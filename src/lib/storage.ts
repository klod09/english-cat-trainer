import { openDB } from 'idb';
import { eventSchema, type StudyEvent } from './domain';
const db=openDB('cat-english-v1',1,{upgrade(db){db.createObjectStore('events',{keyPath:'id'}).createIndex('user','user');db.createObjectStore('sources');}});
export async function readEvents(user:string):Promise<StudyEvent[]>{return (await(await db).getAllFromIndex('events','user',user)).map(e=>eventSchema.parse(e));}
export async function saveEvents(events:StudyEvent[]){const tx=(await db).transaction('events','readwrite');for(const e of events)await tx.store.put(eventSchema.parse(e));await tx.done;}
export async function cachedSource(key:string,value?:unknown){const database=await db;if(value!==undefined)await database.put('sources',value,key);return database.get('sources',key);}
