type Voice={voiceURI:string;lang:string;localService:boolean};
let sessionVoice:string|undefined;
export function preferredVoice(){if(sessionVoice!==undefined)return sessionVoice;try{return localStorage.getItem('cat-english-voice-v1')??'';}catch{return '';}}
export function savePreferredVoice(uri:string){sessionVoice=uri;try{localStorage.setItem('cat-english-voice-v1',uri);return true;}catch{return false;}}
export function englishVoice<T extends Voice>(voices:T[],preferred:string,online:boolean):T|undefined{
 const available=voices.filter(voice=>/^en(?:-|$)/i.test(voice.lang)&&(online||voice.localService));
 return available.find(voice=>voice.voiceURI===preferred)??available.find(voice=>voice.localService)??available[0];
}
export type OfflineReport={worker:boolean;controlled:boolean;cacheFiles:number;shell:boolean;storage?:{usage:number;quota:number};persistent?:boolean};
export async function offlineReport():Promise<OfflineReport>{
 const report:OfflineReport={worker:false,controlled:false,cacheFiles:0,shell:false};
 if('serviceWorker'in navigator){
  const registration=await navigator.serviceWorker.getRegistration();
  report.worker=!!registration?.active;report.controlled=!!navigator.serviceWorker.controller;
  if(registration&&'caches'in globalThis){
   const names=(await caches.keys()).filter(name=>name.startsWith('workbox-precache-')&&name.endsWith(registration.scope));
   const requests=(await Promise.all(names.map(async name=>(await caches.open(name)).keys()))).flat();
   const files=[...new Set(requests.map(request=>new URL(request.url).pathname))];report.cacheFiles=files.length;
   report.shell=files.some(path=>path.endsWith('/index.html'))&&files.some(path=>path.endsWith('.js'))&&files.some(path=>path.endsWith('/cat.svg'));
  }
 }
 if(navigator.storage?.estimate){const estimate=await navigator.storage.estimate();if(estimate.usage!==undefined&&estimate.quota!==undefined)report.storage={usage:estimate.usage,quota:estimate.quota};}
 if(navigator.storage?.persisted)report.persistent=await navigator.storage.persisted();
 return report;
}
