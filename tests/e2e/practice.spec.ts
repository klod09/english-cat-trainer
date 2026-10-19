import {test,expect} from '@playwright/test';
import {stat} from 'node:fs/promises';
import {lessons} from '../../src/lib/content';
test('свободная практика: черновик, самопроверка, очистка с отменой и офлайн',async({page,context},info)=>{
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();
 await page.getByRole('button',{name:'Свободная практика',exact:true}).click();
 const input=page.getByLabel('Черновик на английском');
 await expect(input).toBeEnabled();await input.fill('Hello! My name is Anna. I have a friend and a blue notebook.');
 await expect(page.getByRole('status')).toContainText('Черновик сохранён');
 await page.getByRole('button',{name:'Проверить черновик'}).click();
 await expect(page.getByRole('region',{name:'Самопроверка текста'})).toContainText('не оценивает смысл');
 await page.getByRole('button',{name:'Очистить черновик',exact:true}).click();await expect(input).toHaveValue('');
 await page.getByRole('button',{name:'Отменить очистку'}).click();await expect(input).toHaveValue(/My name is Anna/);
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Скачать текст',exact:true}).click();expect((await download).suggestedFilename()).toContain('cat-writing');
 await page.getByRole('button',{name:'Главная',exact:true}).filter({visible:true}).click();
 await page.getByRole('button',{name:'Свободная практика',exact:true}).click();await expect(input).toHaveValue(/My name is Anna/);
 await page.screenshot({path:info.outputPath('free-practice.png'),fullPage:true});
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});await page.reload();await context.setOffline(true);await page.reload();
 await page.getByRole('button',{name:'Свободная практика',exact:true}).click();await expect(input).toHaveValue(/My name is Anna/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('устный ответ записывается локально и освобождает микрофон при выходе',async({page},info)=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
   const audio=new AudioContext(),destination=audio.createMediaStreamDestination(),oscillator=audio.createOscillator();
   oscillator.connect(destination);oscillator.start();await audio.resume();
   (window as any).__practiceStream=destination.stream;
   for(const track of destination.stream.getTracks()){const stop=track.stop.bind(track);track.stop=()=>{if(track.readyState==='ended')return;stop();oscillator.stop();void audio.close();};}
   return destination.stream;
  }});
 });
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();
 await page.getByRole('button',{name:'Свободная практика',exact:true}).click();
 await page.getByRole('button',{name:'Записать устный ответ'}).click();
 await expect(page.getByRole('button',{name:'Остановить устный ответ'})).toBeVisible();
 await page.getByRole('button',{name:'Остановить устный ответ'}).click();
 await expect(page.getByLabel('Прослушать свой ответ')).toBeVisible();
 const download=page.waitForEvent('download');await page.getByRole('link',{name:'Скачать запись'}).click();const file=await download;
 const target=info.outputPath(file.suggestedFilename());await file.saveAs(target);expect((await stat(target)).size).toBeGreaterThan(0);
 await page.getByRole('button',{name:'Вернуться к обучению'}).click();
 expect(await page.evaluate(()=>(window as any).__practiceStream.getTracks().every((track:MediaStreamTrack)=>track.readyState==='ended'))).toBe(true);
});
test('отказ в микрофоне не мешает письменной практике',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{throw new DOMException('Denied','NotAllowedError');}}));
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();await page.getByRole('button',{name:'Свободная практика',exact:true}).click();
 await page.getByRole('button',{name:'Записать устный ответ'}).click();await expect(page.getByRole('alert')).toContainText('Микрофон недоступен');
 await expect(page.getByLabel('Черновик на английском')).toBeEnabled();
});
test('готовность офлайн показывает кэш готовой PWA',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});await page.reload();
 await page.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
 await page.getByRole('button',{name:'Проверить офлайн-файлы'}).click();
 await expect(page.getByRole('region',{name:'Готовность к офлайн'})).toContainText('Основные файлы курса: обнаружены');
});
test('тематический урок сохраняет 13 заданий и предлагает свободный ответ по истории',async({page})=>{
 const target=lessons.find(lesson=>lesson.id==='curr-a1-01-1')!;
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();await page.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
 const events=lessons.slice(0,lessons.indexOf(target)).map(lesson=>({id:crypto.randomUUID(),user:'local-learner',at:'2026-10-19T10:00:00.000Z',kind:'lesson',lesson:lesson.id,score:1,seconds:1,mistakes:[]}));
 await page.locator('input[type=file]').setInputFiles({name:'prior-lessons.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,user:'local-learner',events}))});
 await expect(page.getByRole('alert')).toContainText('объединена');await page.getByRole('button',{name:'Главная',exact:true}).filter({visible:true}).click();await page.getByRole('button',{name:'Продолжить урок',exact:false}).click();
 await expect(page.getByRole('heading',{name:target.title,exact:true})).toBeVisible();await page.getByRole('button',{name:'Продолжить',exact:true}).click();await page.getByRole('button',{name:'К упражнениям'}).click();
 for(const exercise of target.exercises){
  if(exercise.options)await page.getByRole('button',{name:exercise.answer,exact:true}).click();else await page.getByLabel('Твой ответ',{exact:true}).fill(exercise.answer);
  await page.getByRole('button',{name:'Проверить',exact:true}).click();await page.getByRole('button',{name:/Далее|Завершить урок/}).click();
 }
 await expect(page.getByRole('heading',{name:'Отличная работа!'})).toBeVisible();await page.getByRole('button',{name:'Свободная практика по теме'}).click();
 await expect(page.getByText(target.practicePrompt!,{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
