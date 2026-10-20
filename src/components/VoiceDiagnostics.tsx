import {useEffect,useState} from 'react';
import {Headphones,RefreshCw,Volume2,WifiOff} from 'lucide-react';
import {preferredVoice,savePreferredVoice} from '../lib/offline';

type VoiceStatus={name:string;lang:string;local:boolean;uri:string};
export function VoiceDiagnostics({say}:{say:(text:string,rate?:number,browserDefault?:boolean)=>void}){
 const[voices,setVoices]=useState<VoiceStatus[]>([]);
 const[supported,setSupported]=useState(false);
 const[online,setOnline]=useState(typeof navigator==='undefined'?true:navigator.onLine);
 const[ready,setReady]=useState(false);
 const[selected,setSelected]=useState(preferredVoice),[message,setMessage]=useState('');
 useEffect(()=>{
   if(!('speechSynthesis' in window)){setReady(true);return;}
   const synth=window.speechSynthesis;
   setSupported(true);
   const read=()=>{setVoices(synth.getVoices().filter(v=>/^en(?:-|$)/i.test(v.lang)).map(v=>({name:v.name,lang:v.lang,local:v.localService,uri:v.voiceURI})));setReady(true);};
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
     {voices.length>0&&<><label className="field">Английский голос на этом устройстве<select value={voices.some(v=>v.uri===selected)?selected:''} onChange={event=>{setSelected(event.target.value);setMessage(savePreferredVoice(event.target.value)?'Выбор голоса сохранён для этого устройства':'Выбор действует до закрытия приложения; браузер не разрешил сохранить его.');}}><option value="">Выбрать автоматически</option>{voices.map(v=><option key={v.uri} value={v.uri}>{v.name} · {v.lang} · {v.local?'локальный':'сетевой'}</option>)}</select></label><div className="voice-list"><strong>Доступные голоса</strong><ul>{voices.slice(0,8).map(v=><li key={v.uri}>{v.name} · {v.lang} · {v.local?'На устройстве':'Может требовать интернет'}</li>)}</ul></div></>}
     <div className="inline-actions"><button className="secondary" type="button" onClick={()=>setVoices(window.speechSynthesis.getVoices().filter(v=>/^en(?:-|$)/i.test(v.lang)).map(v=>({name:v.name,lang:v.lang,local:v.localService,uri:v.voiceURI})))}><RefreshCw size={17}/> Проверить снова</button><button className="secondary" type="button" onClick={()=>say('Hello! Let us learn English together.',0.9)}><Volume2 size={17}/> Проверить звук</button><button className="secondary" type="button" disabled={!online} onClick={()=>say('Hello! Let us learn English together.',0.9,true)}>Проверить системный выбор</button></div>{message&&<p role="status">{message}</p>}
     <p>Качество голоса и работа офлайн зависят от браузера и настроек устройства. Эта проверка не гарантирует воспроизведение без интернета.</p>
   </>}
 </section>;
}
