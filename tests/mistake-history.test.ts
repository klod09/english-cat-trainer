import {describe,expect,it} from 'vitest';
import {lessons,type Lesson} from '../src/lib/content';
import {eventSchema,parseBackup,progress,type StudyEvent} from '../src/lib/domain';
import {mistakeHistory} from '../src/lib/mistake-history';
import {reviewPlan} from '../src/lib/review-plan';

type Attempt=Extract<StudyEvent,{kind:'lesson'}>;
const user='history-test',lesson=lessons[0];
function attempt(mistakes:number[],at='2026-10-19T10:00:00.000Z',score=.75,lessonId=lesson.id):Attempt{
 return {id:crypto.randomUUID(),user,at,kind:'lesson',lesson:lessonId,score,seconds:40,mistakes};
}
function reviewed(plan:Lesson,mistakes:number[]=[],at='2026-10-19T11:00:00.000Z'):Attempt{
 return {...attempt(mistakes,at,1,'review'),reviewItems:plan.reviewItems};
}

describe('История исправленных ошибок',()=>{
 it('закрывает ошибку успешным первым ответом при повторном прохождении урока',()=>{
  const failed=attempt([0]),fixed=attempt([],'2026-10-19T11:00:00.000Z',1);
  expect(mistakeHistory([fixed,failed])).toEqual([expect.objectContaining({lesson:lesson.id,index:0,failures:1,correctedAt:fixed.at,sourceAttempt:fixed.id})]);
 });
 it('связывает ответы повторения с исходными заданиями и закрывает только правильные',()=>{
  const source=attempt([0,1]),plan=reviewPlan([source])!;
  expect(plan.reviewItems).toEqual([0,1].map(index=>({lesson:lesson.id,index,sourceAttempt:source.id})));
  const result=reviewed(plan,[1]);
  const history=mistakeHistory([source,result]);
  expect(history.find(item=>item.index===0)?.correctedAt).toBe(result.at);
  expect(history.find(item=>item.index===1)).toMatchObject({failures:2});
  expect(history.find(item=>item.index===1)?.correctedAt).toBeUndefined();
  expect(reviewPlan([source,result])?.reviewItems?.map(item=>item.index)).toEqual([1]);
 });
 it('ответ после ошибки и подсказки не считается исправлением',()=>{
  const source=attempt([0]),result=reviewed(reviewPlan([source])!,[0]);
  expect(mistakeHistory([source,result])[0]).toMatchObject({failures:2});
  expect(mistakeHistory([source,result])[0].correctedAt).toBeUndefined();
 });
 it('повторная ошибка снова открывает ранее исправленное задание',()=>{
  const source=attempt([0]),fixed=reviewed(reviewPlan([source])!);
  const mixed=reviewPlan([source,fixed],'all','A1','mixed')!;
  const index=mixed.reviewItems!.findIndex(item=>item.lesson===lesson.id&&item.index===0);
  const failed=reviewed(mixed,[index],'2026-10-19T12:00:00.000Z');
  expect(mistakeHistory([source,fixed,failed]).find(item=>item.index===0)).toMatchObject({failures:2,firstFailedAt:source.at,lastFailedAt:failed.at});
  expect(mistakeHistory([source,fixed,failed]).find(item=>item.index===0)?.correctedAt).toBeUndefined();
 });
 it('успешная тренировка без прежних ошибок не создаёт историю ошибок',()=>{
  const source=attempt([]),plan=reviewPlan([source])!;
  expect(mistakeHistory([source,reviewed(plan)])).toEqual([]);
 });
 it('ошибка в смешанной тренировке создаёт новое задание для повторения',()=>{
  const source=attempt([]),plan=reviewPlan([source],'all','all','mixed')!,failed=reviewed(plan,[0]);
  expect(mistakeHistory([source,failed])).toEqual([expect.objectContaining({index:plan.reviewItems![0].index,failures:1})]);
  expect(mistakeHistory([source,failed])[0].correctedAt).toBeUndefined();
 });
 it('не позволяет старому повторению закрыть ошибку из новой попытки урока',()=>{
  const old=attempt([0]),plan=reviewPlan([old])!;
  const newer=attempt([0],'2026-10-19T10:30:00.000Z');
  expect(mistakeHistory([reviewed(plan),newer,old])[0]).toMatchObject({sourceAttempt:newer.id,failures:2});
  expect(mistakeHistory([reviewed(plan),newer,old])[0].correctedAt).toBeUndefined();
 });
 it('игнорирует неизвестную связь, другого владельца и повторение раньше источника',()=>{
  const source=attempt([0]),plan=reviewPlan([source])!;
  const unknown={...reviewed(plan),reviewItems:[{lesson:lesson.id,index:0,sourceAttempt:crypto.randomUUID()}]};
  const foreign={...reviewed(plan),user:'another-user'};
  const early=reviewed(plan,[],'2026-10-19T09:00:00.000Z');
  for(const event of [unknown,foreign,early])expect(mistakeHistory([source,event])[0].correctedAt).toBeUndefined();
 });
 it('сохраняет старые повторения без связей, не приписывая им исправления',()=>{
  const source=attempt([0]),legacy=attempt([],'2026-10-19T11:00:00.000Z',1,'review');
  expect(eventSchema.parse(legacy)).toEqual(legacy);
  expect(mistakeHistory([source,legacy])[0].correctedAt).toBeUndefined();
 });
 it('дубликаты событий и некорректные индексы не умножают ошибки',()=>{
  const source=attempt([0,0,999]),result=reviewed(reviewPlan([source])!,[0]);
  expect(mistakeHistory([source,source,result,result])).toHaveLength(1);
  expect(mistakeHistory([source,source,result,result])[0].failures).toBe(2);
 });
 it('стабильно разрешает одинаковое время по UUID',()=>{
  const failed={...attempt([0]),id:'10000000-0000-4000-8000-000000000001'};
  const fixed={...attempt([]),id:'10000000-0000-4000-8000-000000000002'};
  expect(mistakeHistory([fixed,failed])).toEqual(mistakeHistory([failed,fixed]));
  expect(mistakeHistory([fixed,failed])[0].correctedAt).toBe(fixed.at);
 });
 it('не открывает уроки и не добавляет XP за исправление в повторении',()=>{
  const source=attempt([0],undefined,.25),result=reviewed(reviewPlan([source])!);
  expect(progress([source,result]).completed).toEqual([]);
  expect(progress([source,result]).xp).toBe(0);
  expect(mistakeHistory([source,result])[0].correctedAt).toBe(result.at);
 });
});

describe('Резервные копии со связями повторений',()=>{
 it('сохраняет новые связи при экспорте/импорте вместе со старыми событиями',()=>{
  const source=attempt([0]),result=reviewed(reviewPlan([source])!);
  const restored=parseBackup(JSON.stringify({version:1,user,events:[source,result]}),user);
  expect(restored).toEqual([source,result]);
  expect(mistakeHistory(restored)).toEqual(mistakeHistory([source,result]));
 });
 it('отклоняет неизвестные задания, неверные UUID, дубликаты и слишком длинные списки',()=>{
  const source=attempt([0]),result=reviewed(reviewPlan([source])!),valid=result.reviewItems![0];
  for(const reviewItems of [[],[valid,valid],Array.from({length:9},(_,index)=>({...valid,index})),[{...valid,lesson:'review'}],[{...valid,index:999}],[{...valid,sourceAttempt:'invalid'}]]){
   expect(()=>eventSchema.parse({...result,reviewItems})).toThrow();
  }
  expect(()=>eventSchema.parse({...source,reviewItems:[valid]})).toThrow();
 });
});

describe('Смешанные тренировки по уровню материала',()=>{
 const studied=['A1','A2','B1','B2'].map(level=>lessons.find(lesson=>lesson.level===level)!);
 const events=studied.map(lesson=>attempt([],undefined,1,lesson.id));
 it('чередует изученные уровни и навыки, не повторяя задания',()=>{
  const plan=reviewPlan(events,'all','all','mixed')!;
  expect(plan.exercises).toHaveLength(8);
  expect(new Set(plan.reviewItems!.map(item=>lessons.find(lesson=>lesson.id===item.lesson)!.level))).toEqual(new Set(['A1','A2','B1','B2']));
  expect(new Set(plan.exercises.map(exercise=>exercise.kind)).size).toBeGreaterThan(1);
  expect(new Set(plan.reviewItems!.map(item=>`${item.lesson}:${item.index}`)).size).toBe(8);
  plan.reviewItems!.forEach((item,index)=>expect(plan.exercises[index]).toEqual(lessons.find(lesson=>lesson.id===item.lesson)!.exercises[item.index]));
  expect(plan.level).toBe('B2');
 });
 it('совместно учитывает навык и выбранный уровень',()=>{
  const plan=reviewPlan(events,'read','B1','mixed')!;
  expect(plan.exercises.every(exercise=>exercise.kind==='read')).toBe(true);
  expect(plan.reviewItems!.every(item=>lessons.find(lesson=>lesson.id===item.lesson)!.level==='B1')).toBe(true);
  expect(reviewPlan([events[0]],'all','B2','mixed')).toBeNull();
 });
 it('не добавляет непройденные задания из незнакомых уроков',()=>{
  const failed=attempt([0],undefined,.25),plan=reviewPlan([failed],'all','all','mixed')!;
  expect(plan.reviewItems).toEqual([{lesson:lesson.id,index:0,sourceAttempt:failed.id}]);
 });
 it('меняет подбор после завершённого повторения, сохраняя детерминированность',()=>{
  const events=lessons.filter(lesson=>lesson.level==='A1').slice(0,5).map(lesson=>attempt([],undefined,1,lesson.id));
  const first=reviewPlan(events,'all','A1','mixed')!;
  const next=reviewPlan([...events,reviewed(first)],'all','A1','mixed')!;
  expect(next.reviewItems).not.toEqual(first.reviewItems);
  expect(reviewPlan([...events].reverse(),'all','A1','mixed')).toEqual(first);
 });
});
