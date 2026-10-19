import {expect,it} from 'vitest';
import {topicContexts,contextualExercises} from '../src/lib/topic-contexts';
import {fullCurriculum} from '../src/lib/full-curriculum';
import type {Level} from '../src/lib/content';

it('64 темы имеют связные авторские истории и по четыре разных вопроса/реплики',()=>{
 const stories=new Set<string>(),limits={A1:50,A2:70,B1:85,B2:100};
 for(const [level,contexts] of Object.entries(topicContexts) as [Level,typeof topicContexts.A1][]){
  expect(contexts).toHaveLength(16);
  for(const context of contexts){
   expect(context.story.split(/\s+/).length,context.story).toBeGreaterThanOrEqual(limits[level]);
   expect(stories.has(context.story)).toBe(false);stories.add(context.story);
   expect(context.questions).toHaveLength(4);expect(context.dialogue).toHaveLength(4);
   for(const pairs of [context.questions,context.dialogue]){
    expect(new Set(pairs.map(([q])=>q)).size).toBe(4);
    expect(new Set(pairs.map(([,a])=>a)).size).toBe(4);
    expect(pairs.every(([q,a])=>q.trim()&&a.trim())).toBe(true);
   }
   expect(context.grammar[0]).toContain('___');
   expect(new Set(context.grammar.slice(1,4)).size).toBe(3);
   expect(context.writing.length).toBeGreaterThan(30);
  }
 }
 expect(stories.size).toBe(64);
});
it('768 новых заданий добавляются после исходных индексов, с вариантами грамматики по этапу',()=>{
 for(const level of ['A1','A2','B1','B2'] as const)for(let topic=0;topic<16;topic++)for(let phase=0;phase<4;phase++){
  const extras=contextualExercises(level,topic,phase);
  expect(extras.map(e=>e.kind)).toEqual(['read','dialogue',phase===1?'listen':phase===2?'write':'choice']);
  for(const e of extras)if(e.options){expect(e.options).toContain(e.answer);expect(new Set(e.options).size).toBe(e.options.length);}
  const id=`curr-${level.toLowerCase()}-${String(topic+1).padStart(2,'0')}-${phase+1}`;
  const lesson=fullCurriculum.find(l=>l.id===id)!;
  expect(lesson.exercises.slice(10)).toEqual(extras);
  expect(lesson.exercises[0].kind).toBe('choice');expect(lesson.exercises[9].kind).toBe('write');
  expect(lesson.practicePrompt).toBe(topicContexts[level][topic].writing);
 }
});
