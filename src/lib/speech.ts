import {englishVoice,preferredVoice} from './offline';

export function createSpeechPlayer(synth:SpeechSynthesis,makeUtterance:(text:string)=>SpeechSynthesisUtterance,notify:(message:string)=>void){
 // Keep a strong reference until completion, including on mobile browsers.
 let current:SpeechSynthesisUtterance|null=null;
 let timer:ReturnType<typeof setTimeout>|undefined;
 function clearTimer(){if(timer!==undefined)clearTimeout(timer);timer=undefined;}
 function stop(){clearTimer();current=null;if(synth.speaking||synth.pending)synth.cancel();}
 function speak(text:string,rate:number,online:boolean,browserDefault=false){
  const voice=englishVoice(synth.getVoices(),preferredVoice(),online);
  if(!online&&!voice){notify('Браузер не предоставил локальный английский голос. Проверь список голосов в профиле после перезапуска приложения.');return;}
  stop();
  const utterance=makeUtterance(text);current=utterance;
  utterance.lang=browserDefault&&online?'en-US':voice?.lang??'en-US';
  if(voice&&!(browserDefault&&online))utterance.voice=voice;
  utterance.rate=rate;utterance.volume=1;utterance.pitch=1;
  utterance.onstart=()=>{if(current===utterance){clearTimer();notify('Браузер начал озвучивание. Если звука нет, проверь громкость и попробуй системный выбор голоса.');}};
  utterance.onend=()=>{if(current===utterance){clearTimer();current=null;}};
  utterance.onerror=event=>{if(current!==utterance)return;clearTimer();current=null;notify(`Не удалось озвучить текст (${event.error}). Попробуй другой английский голос или системный выбор в профиле.`);};
  timer=setTimeout(()=>{if(current===utterance)notify('Браузер не подтвердил запуск голоса. Нажми «Проверить системный выбор» в профиле и сообщи результат.');},8000);
  try{
   // Do not cancel an idle engine: WebKit can asynchronously discard the next utterance.
   // Call speak directly from the button's click, without awaiting voice loading.
   if(synth.paused)synth.resume();
   synth.speak(utterance);
  }catch{clearTimer();current=null;notify('Браузер отклонил озвучивание. Перезапусти приложение и попробуй системный выбор голоса в профиле.');}
 }
 return {speak,stop};
}
