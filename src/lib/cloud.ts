import {createClient,type SupabaseClient} from '@supabase/supabase-js';
import {eventSchema,type StudyEvent} from './domain';
import {readEvents,saveEvents,cachedSource} from './storage';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const cloud=url&&key?createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'cat-english-auth-v1'}}):null;
const syncing=new Map<string,{task:Promise<void>;requested:boolean}>();
export function sync(user:string):Promise<void>{
 const pending=syncing.get(user);if(pending){pending.requested=true;return pending.task;}
 if(!cloud||!navigator.onLine)return Promise.resolve();
 // Таймер, восстановление сети и завершение урока могут совпасть.
 // Повторный запрос требует ещё одного прохода: за время обмена мог
 // сохраниться новый результат урока. Все вызывающие ждут и этот проход.
 const client=cloud;
 const state={task:Promise.resolve(),requested:false};
 state.task=(async()=>{
  do{state.requested=false;await syncJournal(client,user);}while(state.requested);
 })().finally(()=>{syncing.delete(user);});
 syncing.set(user,state);return state.task;
}
async function syncJournal(cloud:SupabaseClient,user:string){
 const {data:{user:verified},error:authError}=await cloud.auth.getUser();if(authError||verified?.id!==user)throw Error('Для синхронизации войдите повторно');
 const local=await readEvents(user);
 for(let i=0;i<local.length;i+=100){const {error}=await cloud.from('sync_operations').upsert(local.slice(i,i+100).map(event=>({id:event.id,user_id:user,event})),{onConflict:'id',ignoreDuplicates:true});if(error)throw error;}
 let offset=0;for(;;){const {data,error}=await cloud.from('sync_operations').select('event').eq('user_id',user).order('id').range(offset,offset+499);if(error)throw error;const events=(data??[]).map(row=>eventSchema.parse(row.event));if(events.some(e=>e.user!==user))throw Error('Неверный владелец данных');await saveEvents(events);if(data.length<500)break;offset+=500;}
}
export async function dictionary(word:string){
 const cached=await cachedSource(word);if(cached&&Date.now()-cached.fetched<7*86400000)return cached;
 const stale=cached&&cached.license&&/^https:\/\//.test(cached.licenseUrl??'')?{...cached,stale:true}:null;
 if(typeof navigator!=='undefined'&&navigator.onLine===false){if(stale)return stale;throw Error('Без интернета доступен встроенный словарь и ранее сохранённые определения.');}
 try{
 const response=await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,{signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error('Словарь временно недоступен. Встроенные слова доступны офлайн.');
 const entries=await response.json();const item=entries[0];
 const data={fetched:Date.now(),word,phonetic:item.phonetic??'',definition:item.meanings?.[0]?.definitions?.[0]?.definition??'',source:typeof item.sourceUrls?.[0]==='string'&&item.sourceUrls[0].startsWith('https://')?item.sourceUrls[0]:'https://dictionaryapi.dev/',license:item.license?.name??'Смотрите лицензию источника',licenseUrl:item.license?.url??'https://dictionaryapi.dev/'};
 if(item.license?.name&&/^https:\/\//.test(item.license?.url??''))await cachedSource(word,data);return data;
 }catch(error){if(stale)return stale;throw error;}
}

/** Обновляем ограниченную порцию устаревших слов при старте/восстановлении сети. */
export async function refreshDictionary(words:string[]){
 let fetched=0,attempted=0;
 for(const word of [...new Set(words)].filter(w=>/^[a-z]+$/i.test(w))){
  const cached=await cachedSource(word);
  if(cached&&Date.now()-cached.fetched<7*86400000)continue;
  const result=await dictionary(word);attempted++;if(!result.stale)fetched++;if(attempted>=3)break;
 }
 return fetched;
}
