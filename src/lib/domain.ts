import { z } from 'zod';
import { lessons } from './content';
const card=z.object({ease:z.number().min(1.3).max(10),intervalDays:z.number().int().nonnegative(),reps:z.number().int().nonnegative(),dueISO:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),lastISO:z.string().nullable()});
const reviewItem=z.object({lesson:z.string(),index:z.number().int().nonnegative(),sourceAttempt:z.string().uuid()})
 .refine(item=>{const lesson=lessons.find(l=>l.id===item.lesson);return !!lesson&&item.index<lesson.exercises.length;},'Неизвестное исходное задание');
const reviewItems=z.array(reviewItem).min(1).max(8).refine(items=>new Set(items.map(item=>`${item.lesson}:${item.index}`)).size===items.length,'Задания повторяются');
export const eventSchema=z.discriminatedUnion('kind',[
 z.object({id:z.string().uuid(),user:z.string(),at:z.string().datetime(),kind:z.literal('lesson'),lesson:z.string().refine(id=>id==='review'||lessons.some(l=>l.id===id)),score:z.number().min(0).max(1),seconds:z.number().int().min(0).max(86400),mistakes:z.array(z.number().int().nonnegative()),reviewItems:reviewItems.optional()})
  .refine(event=>!event.reviewItems||event.lesson==='review','Связи заданий разрешены только для повторения'),
 z.object({id:z.string().uuid(),user:z.string(),at:z.string().datetime(),kind:z.literal('word'),word:z.string().max(100),card,favorite:z.boolean()}),
 z.object({id:z.string().uuid(),user:z.string(),at:z.string().datetime(),kind:z.literal('settings'),name:z.string().max(40),goal:z.union([z.literal(15),z.literal(30),z.literal(45),z.literal(60)]),theme:z.enum(['light','dark']),sound:z.boolean(),motion:z.boolean()})
]);
export type StudyEvent=z.infer<typeof eventSchema>;
export type Settings=Extract<StudyEvent,{kind:'settings'}>;
export const backupSchema=z.object({version:z.literal(1),user:z.string(),events:z.array(eventSchema).max(50000)});
export const normalize=(s:string)=>s.trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
export function progress(events:StudyEvent[]) {
 const scores:Record<string,number>={}; const words:Record<string,Extract<StudyEvent,{kind:'word'}>>={}; let settings:Settings|undefined;
 const sorted=[...new Map(events.map(e=>[e.id,e])).values()].sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id));
 for(const e of sorted){if(e.kind==='lesson')scores[e.lesson]=Math.max(scores[e.lesson]??0,e.score);if(e.kind==='word')words[e.word]=e;if(e.kind==='settings')settings=e;}
 const completed=lessons.filter(l=>(scores[l.id]??0)>=.7).map(l=>l.id);
 const attempts=sorted.filter((e):e is Extract<StudyEvent,{kind:'lesson'}>=>e.kind==='lesson');
 const xp=completed.length*30; // награда однократно за освоенный урок
 return {scores,words,settings,completed,xp,attempts,seconds:attempts.reduce((n,e)=>n+e.seconds,0),accuracy:attempts.length?Math.round(attempts.reduce((n,e)=>n+e.score,0)/attempts.length*100):0};
}
export function unlocked(id:string,completed:string[]){const i=lessons.findIndex(l=>l.id===id);return i>=0&&(i===0||lessons.slice(0,i).every(l=>completed.includes(l.id)));}
export function localDay(date:Date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function streak(events:StudyEvent[],now=new Date()){const days=new Set(events.filter(e=>e.kind==='lesson').map(e=>localDay(new Date(e.at))));const d=new Date(now);if(!days.has(localDay(d)))d.setDate(d.getDate()-1);let n=0;while(days.has(localDay(d))){n++;d.setDate(d.getDate()-1);}return n;}
export function parseBackup(text:string,user:string){const data=backupSchema.parse(JSON.parse(text));if(data.user!==user||data.events.some(e=>e.user!==user))throw Error('Резервная копия принадлежит другому пользователю');return data.events;}
