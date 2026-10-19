import {describe,expect,it} from 'vitest';
import {storyLessons} from '../src/lib/story-lessons';
import {lessons,levels} from '../src/lib/content';

describe('Original CEFR reading stories',()=>{
 it('has one unique narrative on each level',()=>{
   expect(storyLessons).toHaveLength(4);
   expect(new Set(storyLessons.map(l=>l.id)).size).toBe(4);
   for(const level of levels)expect(storyLessons.filter(l=>l.level===level.id)).toHaveLength(1);
 });
 it('has comprehension questions about meaning, audio, grammar and writing',()=>{
   for(const story of storyLessons){
     expect(story.exercises).toHaveLength(8);
     const readings=story.exercises.filter(e=>e.kind==='read');
     expect(readings).toHaveLength(4);
     expect(readings[0].passage?.length).toBeGreaterThan(200);
     expect(story.exercises.filter(e=>e.kind==='listen')).toHaveLength(1);
     expect(story.exercises.filter(e=>e.kind==='write')).toHaveLength(1);
     for(const exercise of story.exercises){
       expect(exercise.explanation.trim()).not.toBe('');
       if(exercise.options){
         expect(exercise.options).toContain(exercise.answer);
         expect(new Set(exercise.options).size).toBe(exercise.options.length);
       }
     }
   }
 });
 it('keeps all stories before their checkpoints',()=>{
   for(const level of levels){
     const block=lessons.filter(l=>l.level===level.id);
     expect(block.at(-1)?.checkpoint).toBe(true);
     const story=storyLessons.find(l=>l.level===level.id)!;
     expect(block.indexOf(story)).toBeGreaterThanOrEqual(0);
     expect(block.indexOf(story)).toBeLessThan(block.length-1);
   }
 });
});
