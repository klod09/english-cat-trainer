import {useEffect,useState} from 'react';
import {Headphones,RefreshCw,Volume2,WifiOff} from 'lucide-react';

type VoiceStatus={name:string;lang:string;local:boolean};
export function VoiceDiagnostics({say}:{say:(text:string,rate?:number)=>void}){
 const[voices,setVoices]=useState<VoiceStatus[]>([]);
 const[supported,setSupported]=useState(false);
 const[online,setOnline]=useState(typeof navigator==='undefined'?true:navigator.onLine);
 const[ready,setReady]=useState(false);
 useEffect(()=>{
   if(!('speechSynthesis' in window)){setReady(true);return;}
   const synth=window.speechSynthesis;
   setSupported(true);
   const read=()=>{setVoices(synth.getVoices().filter(v=>/^en(?:-|$)/i.test(v.lang)).map(v=>({name:v.name,lang:v.lang,local:v.localService})));setReady(true);};
   read();
   synth.addEventListener?.('voiceschanged',read);
   window.addEventListener('online',onOnline);
   window.addEventListener('offline',onOffline);
   return()=>{synth.removeEventListener?.('voiceschanged',read);window.removeEventListener('online',onOnline);window.removeEventListener('offline',onOffline);};
 },[]);
 function onOnline(){setOnline(true);}
 function onOffline(){setOnline(false);}
 const local=voices.filter(v=>v.local);
 return <section className="card settings-card" aria-label="Диагностика озвучивания">
   <h3><Headphones size={20}/> Голос и аудирование</h3>
   {!supported?<p>Этот браузер не поддерживает синтез речи. Аудиозадания здесь могут быть недоступны.</p>:<>
     <p>{!ready?'Проверяем установленные голоса…':voices.length? `Доступно английских голосов: ${voices.length}. Из них локальных: ${local.length}.`:'Английские голоса пока не обнаружены. В iOS и Android список может загружаться не сразу.'}</p>
     {!online&&<p><WifiOff size={16}/> Сейчас нет подключения к интернету.</p>}
     <p>{local.length?'Для аудирования без интернета попробуй локальный английский голос.': 'Чтобы пользоваться аудированием без интернета, установи английский системный голос на устройстве и проверь его доступность после перезагрузки приложения.'}</p>
     {voices.length>0&&<div className="voice-list"><strong>Доступные голоса</strong><ul>{voices.slice(0,8).map(v=><li key={v.name+'-'+v.lang}>{v.name} · {v.lang} · {v.local?'На устройстве':'Может требовать интернет'}</li>)}</ul></div>}
     <div className="inline-actions"><button className="secondary" type="button" onClick={()=>setVoices(window.speechSynthesis.getVoices().filter(v=>/^en(?:-|$)/i.test(v.lang)).map(v=>({name:v.name,lang:v.lang,local:v.localService})))}><RefreshCw size={17}/> Проверить снова</button><button className="secondary" type="button" onClick={()=>say('Hello! Let us learn English together.',0.9)}><Volume2 size={17}/> Проверить звук</button></div>
     <p>Качество голоса и работа офлайн зависят от браузера и настроек устройства. Эта проверка не гарантирует воспроизведение без интернета.</p>
   </>}
 </section>;
}
