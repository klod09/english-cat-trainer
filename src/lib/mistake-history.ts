import {lessons} from './content';
import {progress,type StudyEvent} from './domain';

type Attempt=Extract<StudyEvent,{kind:'lesson'}>;
export type Mistake={lesson:string;index:number;sourceAttempt:string;firstFailedAt:string;lastFailedAt:string;failures:number;correctedAt?:string};
const sourceLessons=new Map(lessons.map(lesson=>[lesson.id,lesson]));

/** Rebuild from the immutable journal; timestamps and IDs use progress() ordering. */
export function mistakeState(events:StudyEvent[]){
 const p=progress(events),latest=new Map<string,Attempt>(),history=new Map<string,Mistake>();
 function result(lesson:string,index:number,sourceAttempt:string,at:string,failed:boolean){
  const key=`${lesson}:${index}`,old=history.get(key);
  if(failed){history.set(key,{lesson,index,sourceAttempt,firstFailedAt:old?.firstFailedAt??at,lastFailedAt:at,failures:(old?.failures??0)+1});}
  else if(old){history.set(key,{...old,sourceAttempt,correctedAt:old.correctedAt??at});}
 }
 for(const attempt of p.attempts){
  const mistakes=new Set(attempt.mistakes);
  if(attempt.lesson!=='review'){
   const lesson=sourceLessons.get(attempt.lesson);if(!lesson)continue;
   latest.set(lesson.id,attempt);
   lesson.exercises.forEach((_,index)=>result(lesson.id,index,attempt.id,attempt.at,mistakes.has(index)));
  }else{
   const seen=new Set<string>();
   attempt.reviewItems?.forEach((item,index)=>{
    const source=latest.get(item.lesson),lesson=sourceLessons.get(item.lesson),key=`${item.lesson}:${item.index}`;
    // A review from an older lesson attempt cannot undo newer work on another device.
    if(!source||source.id!==item.sourceAttempt||source.user!==attempt.user||!lesson?.exercises[item.index]||seen.has(key))return;
    seen.add(key);result(item.lesson,item.index,source.id,attempt.at,mistakes.has(index));
   });
  }
 }
 return {p,latest,history:[...history.values()]};
}
export function mistakeHistory(events:StudyEvent[]){
 return mistakeState(events).history.sort((a,b)=>(b.correctedAt??b.lastFailedAt).localeCompare(a.correctedAt??a.lastFailedAt)||a.lesson.localeCompare(b.lesson)||a.index-b.index);
}
