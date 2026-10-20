import {describe,expect,it} from 'vitest';
import {reviewPlan} from '../src/lib/review-plan';
import {lessons} from '../src/lib/content';
import type {StudyEvent} from '../src/lib/domain';

const user='review-skill-test';
function attempt(lesson:string,mistakes:number[],score=1):StudyEvent{
 return {id:crypto.randomUUID(),user,at:'2026-10-19T14:00:00.000Z',kind:'lesson',lesson,mistakes,score,seconds:20};
}
describe('Skill-filtered adaptive reviews',()=>{
 it('selects only requested listening errors',()=>{
  const lesson=lessons.find(l=>l.exercises.some(e=>e.kind==='listen'))!;
  const listening=lesson.exercises.findIndex(e=>e.kind==='listen');
  const other=lesson.exercises.findIndex(e=>e.kind!=='listen');
  const plan=reviewPlan([attempt(lesson.id,[listening,other],0.5)],'listen');
  expect(plan?.exercises).toEqual([lesson.exercises[listening]]);
 });
 it('supports listening, reading, writing and dialogue focused fallback',()=>{
  const selected=lessons.filter(l=>l.exercises.some(e=>e.kind==='dialogue'||e.kind==='read'||e.kind==='write'));
  const events=selected.map(l=>attempt(l.id,[]));
  for(const skill of ['read','write','dialogue','choice'] as const){
   const plan=reviewPlan(events,skill);
   expect(plan?.exercises.length).toBeGreaterThan(0);
   expect(plan?.exercises.every(e=>e.kind===skill)).toBe(true);
  }
 });
 it('returns null if no completed or incorrect activities match',()=>{
  expect(reviewPlan([],'read')).toBeNull();
 });
});
