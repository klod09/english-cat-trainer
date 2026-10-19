import {afterEach,expect,it,vi} from 'vitest';
import {englishVoice,offlineReport} from '../src/lib/offline';
afterEach(()=>vi.unstubAllGlobals());
it('предпочитает выбранный английский голос, но офлайн не выбирает сетевой',()=>{
 const voices=[{voiceURI:'ru',lang:'ru-RU',localService:true},{voiceURI:'net',lang:'en-US',localService:false},{voiceURI:'local',lang:'en-GB',localService:true}];
 expect(englishVoice(voices,'net',true)?.voiceURI).toBe('net');
 expect(englishVoice(voices,'net',false)?.voiceURI).toBe('local');
 expect(englishVoice(voices,'ru',true)?.voiceURI).toBe('local');
 expect(englishVoice(voices.slice(0,2),'net',false)).toBeUndefined();
});
it('проверяет только кэш текущей области приложения и не удаляет данные',async()=>{
 const scope='https://cat.example.com/';
 const open=vi.fn().mockResolvedValue({keys:async()=>['index.html','assets/app.js','cat.svg'].map(path=>new Request(scope+path))});
 vi.stubGlobal('caches',{keys:async()=>['other-cache','workbox-precache-v2-https://cat.example.com/other/',`workbox-precache-v2-${scope}`],open});
 vi.stubGlobal('navigator',{serviceWorker:{getRegistration:async()=>({scope,active:{}}),controller:{}},storage:{estimate:async()=>({usage:100,quota:1000}),persisted:async()=>true}});
 expect(await offlineReport()).toEqual({worker:true,controlled:true,cacheFiles:3,shell:true,storage:{usage:100,quota:1000},persistent:true});
 expect(open).toHaveBeenCalledExactlyOnceWith(`workbox-precache-v2-${scope}`);
});
it('честно сообщает отсутствие поддержки и неподтверждённый кэш',async()=>{
 vi.stubGlobal('navigator',{});
 expect(await offlineReport()).toEqual({worker:false,controlled:false,cacheFiles:0,shell:false});
});
