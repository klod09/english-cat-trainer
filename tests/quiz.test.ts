import {expect,it} from 'vitest';
import {quizOptions} from '../src/lib/quiz';
it('варианты меняют позиции между сессиями, но не во время исправления ответа',()=>{
 const options=['right','wrong-a','wrong-b'];
 const positions=new Set(Array.from({length:100},(_,seed)=>quizOptions(options,seed,0).indexOf('right')));
 expect(positions.size).toBe(3);expect(quizOptions(options,10,2)).toEqual(quizOptions(options,10,2));
 expect(options).toEqual(['right','wrong-a','wrong-b']);expect(new Set(quizOptions(options,11,1))).toEqual(new Set(options));
});
