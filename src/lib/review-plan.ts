import {lessons,levels,type Lesson,type Exercise,type Level,type ReviewItem} from './content';
import type {StudyEvent} from './domain';
import {mistakeState} from './mistake-history';

export type ReviewSkill='all'|Exercise['kind'];
export type ReviewLevel='all'|Level;
export type ReviewMode='mistakes'|'mixed';
export const skillLabels:Record<ReviewSkill,string>={all:'Все навыки',choice:'Грамматика и лексика',listen:'Аудирование',read:'Чтение',write:'Письмо',dialogue:'Диалоги'};
type Candidate={lesson:Lesson;index:number;exercise:Exercise;reference:ReviewItem};

function interleave<T>(groups:T[][]):T[]{
 const result:T[]=[];
 for(let index=0;groups.some(group=>index<group.length);index++){
  for(const group of groups)if(index<group.length)result.push(group[index]);
 }
 return result;
}
/** Alternate levels, and alternate available skills within each level. */
function mixed(candidates:Candidate[],round:number){
 return interleave(levels.map(level=>interleave(
  (Object.keys(skillLabels) as ReviewSkill[]).filter(skill=>skill!=='all')
   .map(skill=>{
    const group=candidates.filter(item=>item.lesson.level===level.id&&item.exercise.kind===skill);
    const offset=group.length?round%group.length:0;
    return [...group.slice(offset),...group.slice(0,offset)];
   })
 )));
}

export function reviewPlan(events:StudyEvent[],skill:ReviewSkill='all',level:ReviewLevel='all',mode:ReviewMode='mistakes'):Lesson|null{
 const {p,latest,history}=mistakeState(events);
 const open=new Set(history.filter(item=>!item.correctedAt).map(item=>`${item.lesson}:${item.index}`));
 const candidates=lessons.flatMap(lesson=>{
  const source=latest.get(lesson.id);if(!source||level!=='all'&&lesson.level!==level)return [];
  return lesson.exercises.flatMap((exercise,index)=>skill!=='all'&&exercise.kind!==skill?[]:[{
   lesson,index,exercise,reference:{lesson:lesson.id,index,sourceAttempt:source.id},
  }]);
 });
 const errors=candidates.filter(item=>open.has(`${item.lesson.id}:${item.index}`));
 const mastered=candidates.filter(item=>p.completed.includes(item.lesson.id));
 let selected:Candidate[];
 if(mode==='mixed'){
  const seen=new Set<string>();
  const pool=[...errors,...mastered].filter(item=>{
   const key=`${item.lesson.id}:${item.index}`;if(seen.has(key))return false;seen.add(key);return true;
  });
  selected=mixed(pool,p.attempts.filter(attempt=>attempt.lesson==='review'&&attempt.reviewItems?.length).length).slice(0,8);
 }else selected=errors.length?errors.slice(0,8):mastered.slice(0,6);
 if(!selected.length)return null;
 const chosenLevels=levels.filter(level=>selected.some(item=>item.lesson.level===level.id)).map(level=>level.id);
 return {
  id:'review',level:chosenLevels.at(-1)!,
  title:mode==='mixed'?'Смешанная тренировка':skill==='all'?'Повторение и работа над ошибками':'Тренировка навыка',
  description:`Материал: ${chosenLevels.join(', ')}`,
  explanation:mode==='mixed'
   ?`Чередуем доступные навыки и уровни (${chosenLevels.join(', ')}): ошибки и освоенные темы. Это тренировка по материалу курса, а не оценка твоего уровня. Успешный первый ответ отмечает ошибку как исправленную.`
   :'Повторяем ошибки последних попыток. Если ошибок нет — закрепляем освоенные темы. Успешный первый ответ отмечает ошибку как исправленную; ответ после подсказки оставляет её для повторения.',
  words:[],exercises:selected.map(item=>item.exercise),reviewItems:selected.map(item=>item.reference),
 };
}
