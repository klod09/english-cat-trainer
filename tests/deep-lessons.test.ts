import {describe, it, expect} from 'vitest';
import {deepLessons} from '../src/lib/deep-lessons';
import {lessons, levels} from '../src/lib/content';

describe('Curated grammar and dialogue lessons', () => {
 it('adds two unique grammar lessons for each CEFR level', () => {
   expect(deepLessons).toHaveLength(8);
   expect(new Set(deepLessons.map(l=>l.id)).size).toBe(8);
   for(const level of levels) expect(deepLessons.filter(l=>l.level===level.id)).toHaveLength(2);
 });
 it('includes distinct reading, listening, writing and grammar checks with valid options',()=>{
   for(const lesson of deepLessons){
     expect(lesson.exercises).toHaveLength(8);
     for(const kind of ['read','listen','write','choice'] as const) expect(lesson.exercises.some(e=>e.kind===kind)).toBe(true);
     for(const e of lesson.exercises){
       expect(e.explanation.trim()).not.toBe('');
       expect(e.answer.trim()).not.toBe('');
       if(e.options){expect(e.options).toContain(e.answer);expect(new Set(e.options).size).toBe(e.options.length);}
       if(e.kind==='read')expect(e.passage).toContain('\n');
       if(e.kind==='listen')expect(e.audio).toBeTruthy();
     }
   }
 });
 it('keeps control checkpoints at the end of their level',()=>{
   for(const level of levels) {
     const block=lessons.filter(l=>l.level===level.id);
     expect(block.at(-1)?.checkpoint).toBe(true);
     expect(block.slice(0,-1).every(l=>!l.checkpoint)).toBe(true);
   }
 });
});
