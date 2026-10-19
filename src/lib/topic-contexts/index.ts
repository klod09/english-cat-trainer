import type {Exercise,Level} from '../content';
import {contextsA1} from './a1';
import {contextsA2} from './a2';
import {contextsB1} from './b1';
import {contextsB2} from './b2';
export const topicContexts={A1:contextsA1,A2:contextsA2,B1:contextsB1,B2:contextsB2};

/** Append-only enrichment: original exercise indices 0–9 remain unchanged. */
export function contextualExercises(level:Level,topic:number,phase:number):Exercise[]{
 const context=topicContexts[level][topic];
 if(!context||context.questions.length!==4||context.dialogue.length!==4)throw Error('Incomplete topic context');
 const [question,answer]=context.questions[phase];
 const [prompt,reply]=context.dialogue[phase];
 const [cloze,form,wrong1,wrong2,rule]=context.grammar;
 const sentence=(word:string)=>cloze.replace('___',word).replace(/\s+([.!?])/g,'$1');
 const grammar:Exercise=phase===1
  ?{kind:'listen',prompt:'Прослушай предложение из ситуации и выбери точную форму.',audio:sentence(form),options:[form,wrong1,wrong2].map(sentence),answer:sentence(form),explanation:rule}
  :phase===2
   ?{kind:'write',prompt:`Грамматика в ситуации: ${cloze}`,answer:form,explanation:rule}
   :{kind:'choice',prompt:`Грамматика в ситуации: ${cloze}`,options:[form,wrong1,wrong2],answer:form,explanation:rule};
 return [
  {kind:'read',prompt:question,passage:context.story,options:context.questions.map(([,answer])=>answer),answer,explanation:`Ответ по содержанию истории: ${answer}. Сопоставь вопрос с событиями рассказа, а не только с отдельным знакомым словом.`},
  {kind:'dialogue',prompt:'Выбери ответ, который прямо отвечает на реплику собеседника.',audio:prompt,options:context.dialogue.map(([,answer])=>answer),answer:reply,explanation:`На реплику «${prompt}» подходит «${reply}». Эта пара продолжает ситуацию из истории.`},
  grammar,
 ];
}
