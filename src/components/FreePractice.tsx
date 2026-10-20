import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,Download,Mic,Square} from 'lucide-react';
import {Cat} from './Cat';
import type {Lesson} from '../lib/content';
import {readDraft,saveDraft} from '../lib/storage';
import {selfChecks,writingFeedback,writingRanges,type PracticeDraft} from '../lib/free-practice';

export function FreePractice({user,lesson,onBack}:{user:string;lesson:Lesson;onBack:()=>void}){
 const [text,setText]=useState(''),[loaded,setLoaded]=useState(false),[status,setStatus]=useState(''),[checked,setChecked]=useState(false),[undo,setUndo]=useState<string|null>(null),[retry,setRetry]=useState(0);
 const generation=useRef(0);
 const latestDraft=useRef<PracticeDraft|null>(null);
 if(loaded)latestDraft.current={user,lesson:lesson.id,text,updatedAt:new Date().toISOString()};
 useEffect(()=>{let live=true;readDraft(user,lesson.id).then(draft=>{if(live){setText(draft?.text??'');setLoaded(true);}}).catch(()=>{if(live)setStatus('Не удалось открыть черновик. Повтори загрузку; сохранённый текст не перезаписан.');});return()=>{live=false;generation.current++;if(latestDraft.current)void saveDraft(latestDraft.current).catch(()=>{});};},[user,lesson.id,retry]);
 useEffect(()=>{
  if(!loaded)return;
  const revision=++generation.current;setStatus('Сохраняем на устройстве…');
  const timer=setTimeout(()=>{void saveDraft({user,lesson:lesson.id,text,updatedAt:new Date().toISOString()}).then(()=>{if(revision===generation.current)setStatus('Черновик сохранён на этом устройстве');}).catch(()=>{if(revision===generation.current)setStatus('Черновик не сохранён. Скачай текст, прежде чем закрывать экран.');});},400);
  return()=>clearTimeout(timer);
 },[text,loaded,user,lesson.id]);
 const targets=lesson.words.map(word=>word.word),feedback=writingFeedback(text,lesson.level,targets),range=writingRanges[lesson.level];
 function download(){const url=URL.createObjectURL(new Blob([`${lesson.practicePrompt??lesson.title}\n\n${text}`],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`cat-writing-${lesson.id}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 async function leave(){
  if(loaded){try{await saveDraft({user,lesson:lesson.id,text,updatedAt:new Date().toISOString()});}catch{setStatus('Не удалось сохранить. Скачай текст перед выходом.');return;}}
  onBack();
 }
 return <>
  <button className="text-button" onClick={()=>void leave()}><ChevronLeft size={17}/>Вернуться к обучению</button>
  <div className="page-heading"><div><span className="eyebrow">ТВОИ СОБСТВЕННЫЕ СЛОВА</span><h1>Свободная практика</h1><p>{lesson.level} · {lesson.title}</p></div><Cat mood="write" className="practice-cat"/></div>
  <section className="card settings-card"><h3>Твоё задание</h3><p>{lesson.practicePrompt??`Describe a situation connected with “${lesson.title}”. Give details and explain your choices.`}</p><p>Ориентир: {range[0]}–{range[1]} слов. Это практика без оценки, XP и разблокировки уроков.</p>{targets.length>0&&<p>Слова темы: {targets.join(', ')}.</p>}</section>
  <section className="card settings-card"><label className="field">Черновик на английском<textarea maxLength={12000} rows={9} value={text} disabled={!loaded} onChange={event=>{setText(event.target.value);setChecked(false);}}/></label><p role="status">{status}</p>{!loaded&&status&&<button className="secondary" onClick={()=>setRetry(value=>value+1)}>Повторить загрузку черновика</button>}<div className="inline-actions"><button className="primary" disabled={!text.trim()} onClick={()=>setChecked(true)}>Проверить черновик</button><button className="secondary" disabled={!text.trim()} onClick={download}><Download size={17}/>Скачать текст</button><button className="text-button" disabled={!text} onClick={()=>{setUndo(text);setText('');setChecked(false);}}>Очистить черновик</button>{undo!==null&&<button className="text-button" onClick={()=>{setText(undo);setUndo(null);}}>Отменить очистку</button>}</div>
   <p className="muted">Черновик хранится только в этом браузере, отдельно от учебного прогресса. Он не синхронизируется и не входит в JSON-копию прогресса. Для переноса скачай текст.</p>
  </section>
  {checked&&<section className="card settings-card" aria-label="Самопроверка текста"><h3>Проверим структуру</h3><p>Английских слов: {feedback.words} · Фрагментов предложений: {feedback.sentences}</p>{feedback.tips.length>0?<ul>{feedback.tips.map(tip=><li key={tip}>{tip}</li>)}</ul>:<p>По объёму и оформлению черновик готов к внимательному перечитыванию.</p>}{targets.length>0&&<p>Найдены слова темы: {feedback.used.join(', ')||'пока нет'}.</p>}<p>Автоматическая проверка не оценивает смысл, грамматику или CEFR. Перечитай текст по списку:</p>{selfChecks[lesson.level].map(check=><label className="toggle" key={check}><input type="checkbox"/>{check}</label>)}</section>}
  <SpeakingRecorder checks={selfChecks[lesson.level]}/>
 </>;
}

function SpeakingRecorder({checks}:{checks:string[]}){
 const [active,setActive]=useState(false),[pending,setPending]=useState(false),[url,setUrl]=useState(''),[error,setError]=useState(''),[mime,setMime]=useState('');
 const recorder=useRef<MediaRecorder|null>(null),stream=useRef<MediaStream|null>(null),audioUrl=useRef(''),timer=useRef<ReturnType<typeof setTimeout>|null>(null),live=useRef(true);
 function stop(){if(recorder.current?.state==='recording')recorder.current.stop();stream.current?.getTracks().forEach(track=>track.stop());if(timer.current)clearTimeout(timer.current);setActive(false);}
 useEffect(()=>{live.current=true;return()=>{live.current=false;if(timer.current)clearTimeout(timer.current);if(recorder.current?.state==='recording')recorder.current.stop();stream.current?.getTracks().forEach(track=>track.stop());if(audioUrl.current)URL.revokeObjectURL(audioUrl.current);};},[]);
 const supported=typeof MediaRecorder!=='undefined'&&!!navigator.mediaDevices?.getUserMedia;
 async function start(){
  if(pending||active)return;setPending(true);setError('');
  try{
   const input=await navigator.mediaDevices.getUserMedia({audio:true});
   if(!live.current){input.getTracks().forEach(track=>track.stop());return;}
   stream.current=input;
   const type=['audio/webm;codecs=opus','audio/mp4'].find(type=>MediaRecorder.isTypeSupported(type));
   const rec=new MediaRecorder(input,type?{mimeType:type}:undefined),chunks:BlobPart[]=[];recorder.current=rec;
   rec.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
   rec.onstop=()=>{
    input.getTracks().forEach(track=>track.stop());if(timer.current)clearTimeout(timer.current);
    if(!live.current)return;
    const blob=new Blob(chunks,{type:rec.mimeType||type||'audio/webm'});
    if(audioUrl.current)URL.revokeObjectURL(audioUrl.current);
    if(blob.size){audioUrl.current=URL.createObjectURL(blob);setUrl(audioUrl.current);setMime(blob.type);}
    setActive(false);
   };
   rec.onerror=()=>{input.getTracks().forEach(track=>track.stop());if(live.current){setError('Запись прервалась. Попробуй снова или потренируйся без микрофона.');setActive(false);}};
   rec.start();setActive(true);timer.current=setTimeout(stop,120000);
  }catch{stream.current?.getTracks().forEach(track=>track.stop());if(live.current)setError('Микрофон недоступен или доступ не разрешён. Можно проговорить ответ без записи и пройти самопроверку.');}finally{if(live.current)setPending(false);}
 }
 return <section className="card settings-card"><h3>Устный ответ</h3><p>Расскажи по тому же заданию своими словами. Можно записать до двух минут и прослушать себя.</p><p>Здесь звук не отправляется на сервер и не распознаётся. Запись доступна только до выхода с экрана; для сохранения скачай её.</p><div className="inline-actions"><button className="secondary" disabled={!supported||pending} aria-pressed={active} onClick={()=>active?stop():void start()}>{active?<Square size={17}/>:<Mic size={17}/>} {pending?'Открываем микрофон…':active?'Остановить устный ответ':'Записать устный ответ'}</button>{url&&!active&&<a className="secondary" href={url} download={`cat-speaking.${mime.includes('mp4')?'m4a':'webm'}`}>Скачать запись</a>}</div>{!supported&&<p>Запись звука не поддерживается этим браузером. Самопроверка доступна без записи.</p>}{error&&<p role="alert">{error}</p>}{url&&!active&&<audio aria-label="Прослушать свой ответ" controls src={url}/>}
  <details><summary>Как проверить устный ответ</summary><p>Прослушай, понятна ли основная мысль, есть ли пример и где хочется изменить фразу. Балл произношения здесь не вычисляется.</p>{checks.map(check=><label className="toggle" key={check}><input type="checkbox"/>{check}</label>)}</details>
 </section>;
}
