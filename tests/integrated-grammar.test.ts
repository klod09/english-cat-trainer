import {describe,expect,it} from 'vitest';
import {fullCurriculum} from '../src/lib/full-curriculum';
import {grammarPack} from '../src/lib/grammar-pack';

describe('Integrated revision grammar',()=>{
 it('adds CEFR-appropriate grammar to the fourth stage of every topic',()=>{
  for(const level of ['A1','A2','B1','B2'] as const){
   const finalStages=fullCurriculum.filter(lesson=>lesson.level===level&&lesson.id.endsWith('-4'));
   expect(finalStages).toHaveLength(16);
   const levelGrammar=grammarPack.filter(lesson=>lesson.level===level);
   for(const lesson of finalStages){
    const grammar=lesson.exercises[5];
    expect(grammar.kind).toBe('choice');
    expect(grammar.explanation).toContain('Грамматика:');
    expect(levelGrammar.some(topic=>grammar.explanation.includes(topic.title))).toBe(true);
   }
  }
 });
 it('preserves original task positions and stable curriculum IDs when appending context',()=>{
  expect(fullCurriculum).toHaveLength(256);
  for(const lesson of fullCurriculum)expect(lesson.exercises).toHaveLength(13);
  expect(fullCurriculum[0].id).toBe('curr-a1-01-1');
 });
});
