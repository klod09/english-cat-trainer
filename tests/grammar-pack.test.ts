import {describe,expect,it} from 'vitest';
import {grammarPack} from '../src/lib/grammar-pack';
import {lessons,levels} from '../src/lib/content';

describe('Full grammar syllabus',()=>{
 it('has eight original grammar concepts per level, 32 lessons and 256 tasks',()=>{
  expect(grammarPack).toHaveLength(32);
  expect(grammarPack.reduce((sum,lesson)=>sum+lesson.exercises.length,0)).toBe(256);
  expect(new Set(grammarPack.map(l=>l.id)).size).toBe(32);
  for(const level of levels)expect(grammarPack.filter(l=>l.level===level.id)).toHaveLength(8);
 });
 it('contains complete explanations, four distinct grammar checks and cross-skill practice',()=>{
  for(const lesson of grammarPack){
   expect(lesson.explanation.length).toBeGreaterThan(30);
   expect(lesson.exercises).toHaveLength(8);
   expect(lesson.exercises.filter(e=>e.kind==='choice')).toHaveLength(4);
   expect(lesson.exercises.filter(e=>e.kind==='listen')).toHaveLength(2);
   expect(lesson.exercises.filter(e=>e.kind==='read')).toHaveLength(1);
   expect(lesson.exercises.filter(e=>e.kind==='write')).toHaveLength(1);
   for(const e of lesson.exercises){
    expect(e.explanation).toBeTruthy();
    if(e.options){expect(e.options).toContain(e.answer);expect(new Set(e.options).size).toBe(e.options.length);}
    if(e.kind==='listen')expect(e.audio).toBeTruthy();
    if(e.kind==='read')expect(e.passage).toBeTruthy();
   }
  }
 });
 it('keeps checkpoints as final lesson in every level',()=>{
  for(const level of levels)expect(lessons.filter(l=>l.level===level.id).at(-1)?.checkpoint).toBe(true);
 });
});
