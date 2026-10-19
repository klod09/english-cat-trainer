import {z} from 'zod';
import type {Level} from './content';
export const draftSchema=z.object({user:z.string().min(1),lesson:z.string().min(1).max(160),text:z.string().max(12000),updatedAt:z.string().datetime()});
export type PracticeDraft=z.infer<typeof draftSchema>;
export const writingRanges:Record<Level,[number,number]>={A1:[25,60],A2:[50,100],B1:[80,150],B2:[120,220]};
export function writingFeedback(text:string,level:Level,targets:string[]=[]){
 const words=text.match(/[a-z]+(?:['’-][a-z]+)*/gi)??[];
 const lower=new Set(words.map(word=>word.toLowerCase()));
 const sentences=text.split(/[.!?]+(?:\s|$)/).filter(part=>part.trim()).length;
 const [min,max]=writingRanges[level],tips:string[]=[];
 if(words.length<min)tips.push(`Добавь подробности: ориентир для этого задания — ${min}–${max} английских слов.`);
 if(words.length>max)tips.push('Попробуй убрать повторения и оставить детали, которые отвечают на задание. Это ориентир, а не ограничение.');
 if(text.trim()&&!/[.!?]["'”’]?\s*$/.test(text))tips.push('Проверь знак препинания в конце последнего предложения.');
 if(/[а-яё]/i.test(text))tips.push('В черновике есть кириллица. Проверь, какие мысли ты ещё хочешь выразить по-английски.');
 const used=targets.filter(target=>target.toLowerCase().split(/\s+/).every(word=>lower.has(word)));
 if(targets.length&&used.length<Math.min(2,targets.length))tips.push('Попробуй уместно использовать ещё одно слово из темы; совпадение слов не доказывает правильность предложения.');
 return {words:words.length,sentences,used,tips};
}
export const selfChecks:Record<Level,string[]>={
 A1:['Я ответил на задание простыми предложениями.','Я проверил I am / he is / they are и порядок слов.','У предложений есть начало и знак препинания.'],
 A2:['Есть понятная последовательность событий или планов.','Я проверил формы прошедшего времени и вопросы.','Связки because / but / then помогают понять мою мысль.'],
 B1:['Основная мысль подкреплена причиной или примером.','Я различаю факты, мнение и предположения.','Я проверил времена, условные предложения и связность.'],
 B2:['Есть ясная позиция, аргумент и существенная оговорка.','Я рассмотрел альтернативу или ограничение доказательств.','Вывод не сильнее оснований; стиль и связки уместны.'],
};
