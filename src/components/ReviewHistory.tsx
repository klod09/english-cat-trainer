import {useState} from 'react';
import {ChevronLeft,RefreshCw} from 'lucide-react';
import {Cat} from './Cat';
import {lessons,levels} from '../lib/content';
import type {StudyEvent} from '../lib/domain';
import {mistakeHistory} from '../lib/mistake-history';
import {skillLabels,type ReviewSkill,type ReviewLevel,type ReviewMode} from '../lib/review-plan';

export function ReviewFilters({skill,level,onSkill,onLevel}:{skill:ReviewSkill;level:ReviewLevel;onSkill:(skill:ReviewSkill)=>void;onLevel:(level:ReviewLevel)=>void}){
 return <div className="review-filters"><label className="review-skill">Навык для повторения<select aria-label="Выбери навык для повторения" value={skill} onChange={event=>onSkill(event.target.value as ReviewSkill)}>{Object.entries(skillLabels).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
 <label className="review-skill">Уровень материала<select aria-label="Уровень материала" value={level} onChange={event=>onLevel(event.target.value as ReviewLevel)}><option value="all">Все изученные уровни</option>{levels.map(item=><option key={item.id} value={item.id}>{item.id} · {item.name}</option>)}</select></label></div>;
}

export function ReviewHistory({events,onBack,onReview}:{events:StudyEvent[];onBack:()=>void;onReview:(skill:ReviewSkill,level:ReviewLevel,mode:ReviewMode)=>void}){
 const [skill,setSkill]=useState<ReviewSkill>('all'),[level,setLevel]=useState<ReviewLevel>('all'),[status,setStatus]=useState<'open'|'corrected'>('open'),[limit,setLimit]=useState(20);
 const [mode,setMode]=useState<ReviewMode>('mistakes');
 const history=mistakeHistory(events);
 const filtered=history.filter(item=>{
  const lesson=lessons.find(lesson=>lesson.id===item.lesson)!;
  return (skill==='all'||lesson.exercises[item.index].kind===skill)&&(level==='all'||lesson.level===level);
 });
 const open=filtered.filter(item=>!item.correctedAt),corrected=filtered.filter(item=>item.correctedAt),items=status==='open'?open:corrected;
 return <>
  <button className="text-button" onClick={onBack}><ChevronLeft size={17}/>На главную</button>
  <div className="page-heading"><div><span className="eyebrow">ОШИБКИ ПОМОГАЮТ УЧИТЬСЯ</span><h1>История ошибок</h1><p>Успешный первый ответ в уроке или повторении отмечает ошибку как исправленную.</p></div><RefreshCw className="heading-icon"/></div>
  <section className="card settings-card"><ReviewFilters skill={skill} level={level} onSkill={value=>{setSkill(value);setLimit(20);}} onLevel={value=>{setLevel(value);setLimit(20);}}/>
   <div className="filter-tabs" role="group" aria-label="Состояние ошибок"><button className={status==='open'?'selected':''} aria-pressed={status==='open'} onClick={()=>{setStatus('open');setLimit(20);}}>Нужно повторить · {open.length}</button><button className={status==='corrected'?'selected':''} aria-pressed={status==='corrected'} onClick={()=>{setStatus('corrected');setLimit(20);}}>Исправлено · {corrected.length}</button></div>
   <label className="review-skill">Режим тренировки<select aria-label="Режим тренировки" value={mode} onChange={event=>setMode(event.target.value as ReviewMode)}><option value="mistakes">Работа над ошибками</option><option value="mixed">Смешанная тренировка</option></select></label>
   <div className="inline-actions"><button className="primary" onClick={()=>onReview(skill,level,mode)}>{mode==='mistakes'?'Повторить задания':'Смешанная тренировка'}</button></div>
   <p className="muted">Исправления в старых повторениях могут отсутствовать в истории. Уровень обозначает материал курса, а не оценку твоих знаний.</p>
  </section>
  {!items.length?<section className="card" role="status"><Cat mood="rest" className="rest-cat"/><h3>{status==='open'?'Ошибок для повторения пока нет':'Исправленных ошибок пока нет'}</h3><p>{status==='open'?'Здесь появятся сложные задания из завершённых уроков и новых повторений.':'Пройди сложное задание без ошибки с первой попытки — и оно появится здесь.'}</p></section>
   :<div className="mistake-list">{items.slice(0,limit).map(item=>{
    const lesson=lessons.find(lesson=>lesson.id===item.lesson)!,exercise=lesson.exercises[item.index];
    return <article className="card mistake-card" key={`${item.lesson}:${item.index}`}><small>{lesson.level} · {lesson.title} · {skillLabels[exercise.kind]}</small><h2>{exercise.prompt}</h2><p>{item.correctedAt?'Исправлено':'Нужно повторить'} · Ошибок: {item.failures} · {new Date(item.correctedAt??item.lastFailedAt).toLocaleDateString('ru-RU')}</p><details><summary>Разобрать ответ</summary>{exercise.audio&&<p>{exercise.audio}</p>}{exercise.passage&&<p>{exercise.passage}</p>}<p><strong>Правильный ответ: {exercise.answer}</strong></p><p>{exercise.explanation}</p></details></article>;
   })}{items.length>limit&&<button className="secondary" onClick={()=>setLimit(value=>value+20)}>Показать ещё</button>}</div>}
 </>;
}
