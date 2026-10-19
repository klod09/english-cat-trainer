import{lessons,type Lesson}from'./content';import{progress,type StudyEvent}from'./domain';
/** Повторяем только задания, где были ошибки; при отсутствии ошибок — освоенные темы. */
export function reviewPlan(events:StudyEvent[]):Lesson|null{
 const p=progress(events);const errors=new Map<string,Set<number>>();
 for(const attempt of p.attempts){if(attempt.mistakes.length){const set=errors.get(attempt.lesson)??new Set<number>();attempt.mistakes.forEach(i=>set.add(i));errors.set(attempt.lesson,set);}}
 const exercises=lessons.flatMap(l=>l.exercises.filter((_e,i)=>errors.get(l.id)?.has(i))).slice(0,8);
 if(!exercises.length)exercises.push(...lessons.filter(l=>p.completed.includes(l.id)).flatMap(l=>l.exercises).slice(0,6));
 if(!exercises.length)return null;
 return{id:'review',level:'A1',title:'Повторение и работа над ошибками',description:'Закрепим сложные места',explanation:'Эти задания выбраны из твоих ошибок. Если ошибок пока нет — повторяем освоенные темы. Ошибка не мешает учиться: прочитай подсказку и попробуй снова.',words:[],exercises};
}
