import {describe,expect,it} from 'vitest';
import {conversationLessons} from '../src/lib/conversations';
import {lessons,levels} from '../src/lib/content';

describe('Ryzhik conversation lessons',()=>{
 it('has one structured role-play per level',()=>{
  expect(conversationLessons).toHaveLength(4);
  expect(new Set(conversationLessons.map(l=>l.id)).size).toBe(4);
  for(const level of levels) expect(conversationLessons.filter(l=>l.level===level.id)).toHaveLength(1);
 });
 it('has eight spoken contextual exchanges per lesson with distinct valid replies',()=>{
  for(const lesson of conversationLessons){
   expect(lesson.exercises).toHaveLength(8);
   for(const exercise of lesson.exercises){
    expect(exercise.kind).toBe('dialogue');
    expect(exercise.audio?.length).toBeGreaterThan(8);
    expect(exercise.passage).toContain('Рыжик:');
    expect(exercise.options).toContain(exercise.answer);
    expect(new Set(exercise.options).size).toBe(exercise.options?.length);
    expect(exercise.explanation.length).toBeGreaterThan(10);
   }
  }
 });
 it('places conversations before level checkpoints without changing old lesson IDs',()=>{
  for(const level of levels){
   const block=lessons.filter(l=>l.level===level.id);
   expect(block.at(-1)?.checkpoint).toBe(true);
   expect(block.find(l=>l.id===`conversation-${level.id.toLowerCase()}-${{A1:'shop',A2:'hotel',B1:'interview',B2:'debate'}[level.id]}`)).toBeDefined();
  }
  expect(lessons.map(l=>l.id)).toContain('a1-greetings');
 });
});
