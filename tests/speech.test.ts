import {afterEach,expect,it,vi} from 'vitest';
import {createSpeechPlayer} from '../src/lib/speech';
afterEach(()=>vi.useRealTimers());
function setup(){
 const voice={voiceURI:'english',lang:'en-GB',localService:true};
 const synth={getVoices:()=>[voice],speaking:false,pending:false,paused:false,cancel:vi.fn(),resume:vi.fn(),speak:vi.fn()};
 const created:SpeechSynthesisUtterance[]=[];const notify=vi.fn();
 const player=createSpeechPlayer(synth as unknown as SpeechSynthesis,text=>{const u={text} as SpeechSynthesisUtterance;created.push(u);return u;},notify);
 return {synth,created,notify,player,voice};
}
it('не отменяет пустой движок перед speak, возобновляет паузу и передаёт выбранный голос',()=>{
 vi.useFakeTimers();const s=setup();s.synth.paused=true;s.player.speak('Hello',0.9,true);
 expect(s.synth.cancel).not.toHaveBeenCalled();expect(s.synth.resume).toHaveBeenCalledOnce();
 expect(s.synth.speak).toHaveBeenCalledWith(s.created[0]);expect(s.created[0]).toMatchObject({lang:'en-GB',voice:s.voice,volume:1,rate:0.9});s.player.stop();
});
it('отделяет системный выбор от явного голоса, сохраняя локальный голос офлайн',()=>{
 vi.useFakeTimers();const s=setup();s.player.speak('Hello',1,true,true);expect(s.created[0].voice).toBeUndefined();expect(s.created[0].lang).toBe('en-US');
 s.player.speak('Hello',1,false,true);expect(s.created[1].voice).toBe(s.voice);s.player.stop();
});
it('показывает код ошибки и сигнал отсутствия старта, а успешный старт снимает таймер',()=>{
 vi.useFakeTimers();const s=setup();s.player.speak('Hello',1,true);vi.advanceTimersByTime(8000);expect(s.notify).toHaveBeenLastCalledWith(expect.stringContaining('не подтвердил'));
 s.created[0].onerror?.({error:'synthesis-unavailable'} as SpeechSynthesisErrorEvent);expect(s.notify).toHaveBeenLastCalledWith(expect.stringContaining('synthesis-unavailable'));
 s.player.speak('Next',1,true);s.created[1].onstart?.({} as SpeechSynthesisEvent);s.notify.mockClear();vi.advanceTimersByTime(10000);expect(s.notify).not.toHaveBeenCalled();s.player.stop();
});
it('отмена старой фразы не перезаписывает состояние новой, а остановка снимает таймер',()=>{
 vi.useFakeTimers();const s=setup();s.player.speak('Old',1,true);s.synth.speaking=true;s.player.speak('New',1,true);
 expect(s.synth.cancel).toHaveBeenCalledOnce();s.created[0].onerror?.({error:'canceled'} as SpeechSynthesisErrorEvent);expect(s.notify).not.toHaveBeenCalled();s.player.stop();vi.advanceTimersByTime(10000);expect(s.notify).not.toHaveBeenCalled();
});
it('без локального голоса офлайн не отправляет текст сетевому голосу',()=>{
 const s=setup();s.voice.localService=false;s.player.speak('Hello',1,false);expect(s.synth.speak).not.toHaveBeenCalled();expect(s.notify).toHaveBeenCalledWith(expect.stringContaining('локальный'));
});
