import {useEffect,useRef,useState} from 'react';
import {Mic,MicOff} from 'lucide-react';

type RecognitionEvent={results: ArrayLike<ArrayLike<{transcript:string}>>};
type Recognition={lang:string;interimResults:boolean;continuous:boolean;onresult:((event:RecognitionEvent)=>void)|null;onerror:((event:{error:string})=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void;abort:()=>void};
type RecognitionConstructor=new()=>Recognition;
function speechConstructor():RecognitionConstructor|undefined{
 if(typeof window==='undefined')return;
 const w=window as Window & {SpeechRecognition?:RecognitionConstructor;webkitSpeechRecognition?:RecognitionConstructor};
 return w.SpeechRecognition??w.webkitSpeechRecognition;
}
/** Speech input is opt-in, temporary, and depends on the browser/device. No audio is saved here. */
export function SpeechPractice({onRecognized}:{onRecognized:(text:string)=>void}){
 const supported=Boolean(speechConstructor());
 const [active,setActive]=useState(false);
 const [transcript,setTranscript]=useState('');
 const [error,setError]=useState('');
 const instance=useRef<Recognition|null>(null);
 useEffect(()=>()=>{instance.current?.abort();instance.current=null;},[]);
 function start(){
  const Constructor=speechConstructor();if(!Constructor){setError('В этом браузере распознавание речи недоступно. Выбери вариант ответа ниже.');return;}
  if(instance.current){instance.current.abort();instance.current=null;}
  const rec=new Constructor();instance.current=rec;
  rec.lang='en-US';rec.interimResults=false;rec.continuous=false;
  rec.onresult=e=>{
   const phrase=e.results[0]?.[0]?.transcript?.trim()??'';
   setTranscript(phrase);
   if(phrase)onRecognized(phrase);
  };
  rec.onerror=e=>{setError(e.error==='not-allowed'?'Доступ к микрофону запрещён. Можно выбрать ответ вручную.':'Не удалось распознать речь ('+e.error+'). Попробуй ещё раз.');setActive(false);};
  rec.onend=()=>{setActive(false);if(instance.current===rec)instance.current=null;};
  setError('');setTranscript('');setActive(true);
  try{rec.start();}catch{setActive(false);setError('Микрофон сейчас недоступен. Используй обычные варианты ответа.');}
 }
 function stop(){instance.current?.stop();setActive(false);}
 return <div className="speech-practice">
  <button type="button" disabled={!supported} className="secondary" onClick={active?stop:start} aria-pressed={active}>{active?<MicOff size={17}/>:<Mic size={17}/>} {active?'Остановить запись':'Ответить голосом'}</button>
  <small>{supported?'Голос распознаётся средствами браузера. Проверь результат перед отправкой.':'Распознавание речи в этом браузере недоступно.'}</small>
  {transcript&&<p role="status">Распознано: <strong>{transcript}</strong></p>}
  {error&&<p role="alert">{error}</p>}
 </div>;
}
