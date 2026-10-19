import {expect,it} from 'vitest';
import {draftSchema,selfChecks,writingFeedback,writingRanges} from '../src/lib/free-practice';
it('даёт прозрачные ориентиры структуры без оценки грамматики и CEFR',()=>{
 const result=writingFeedback('Hello, my friend! I have a blue notebook.','A1',['friend','notebook','coffee']);
 expect(result.words).toBe(8);expect(result.sentences).toBe(2);expect(result.used).toEqual(['friend','notebook']);expect(result.tips[0]).toContain('25–60');
 expect(result).not.toHaveProperty('score');
});
it('подсказывает проверить кириллицу, пунктуацию, объём и лексику',()=>{
 const result=writingFeedback('Привет. I am Anna','B2',['thesis']);
 expect(result.tips.some(t=>t.includes('кириллица'))).toBe(true);expect(result.tips.some(t=>t.includes('знак препинания'))).toBe(true);
 expect(result.used).toEqual([]);
 const long=writingFeedback('word '.repeat(300),'A1');expect(long.tips.some(t=>t.includes('убрать повторения'))).toBe(true);
});
it('черновик ограничен по размеру и сохраняет владельца',()=>{
 const draft={user:'local-learner',lesson:'a1-greetings',text:'Hello.',updatedAt:new Date().toISOString()};
 expect(draftSchema.parse(draft)).toEqual(draft);expect(()=>draftSchema.parse({...draft,text:'x'.repeat(12001)})).toThrow();
 for(const level of ['A1','A2','B1','B2'] as const){expect(selfChecks[level]).toHaveLength(3);expect(writingRanges[level][0]).toBeLessThan(writingRanges[level][1]);}
});
