import {describe,expect,it} from 'vitest';
import {checkpointExtra} from '../src/lib/checkpoint-pack';
import {lessons,levels} from '../src/lib/content';

describe('CEFR checkpoints',()=>{
 it('requires twelve questions at each level, mixing core skills',()=>{
  for(const level of levels){
   const extra=checkpointExtra[level.id];expect(extra).toHaveLength(9);
   const check=lessons.find(x=>x.id===level.id.toLowerCase()+'-check');
   expect(check?.checkpoint).toBe(true);
   expect(check?.exercises).toHaveLength(12);
   expect(check?.exercises.some(e=>e.kind==='listen')).toBe(true);
   expect(check?.exercises.some(e=>e.kind==='read')).toBe(true);
   expect(check?.exercises.some(e=>e.kind==='write')).toBe(true);
   expect(check?.exercises.filter(e=>e.kind==='choice').length).toBeGreaterThanOrEqual(5);
   for(const e of check!.exercises){
    if(e.options){expect(e.options).toContain(e.answer);expect(new Set(e.options).size).toBe(e.options.length);}
    expect(e.explanation.trim()).not.toBe('');
   }
  }
 });
 it('retains all established checkpoint IDs and makes them last in their level',()=>{
  for(const l of levels){
   const lessonsForLevel=lessons.filter(x=>x.level===l.id);
   expect(lessonsForLevel.at(-1)?.id).toBe(l.id.toLowerCase()+'-check');
  }
 });
});
