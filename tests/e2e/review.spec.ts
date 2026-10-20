import {test,expect} from '@playwright/test';
import {lessons} from '../../src/lib/content';
import type {StudyEvent} from '../../src/lib/domain';

test.beforeEach(async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();
 await expect(page.getByRole('heading',{name:/Привет/})).toBeVisible();
});

test('история ошибок: исправление в повторении сохраняется после офлайн-перезагрузки',async({page,context},testInfo)=>{
 await page.getByRole('button',{name:'Продолжить урок',exact:false}).click();
 await page.getByRole('button',{name:'Продолжить',exact:true}).click();await page.getByRole('button',{name:'К упражнениям'}).click();
 await page.getByRole('button',{name:'Goodbye',exact:true}).click();await page.getByRole('button',{name:'Проверить',exact:true}).click();
 await page.getByRole('button',{name:'Попробовать снова'}).click();
 for(const answer of ['Hello','am','Доброе утро','Anna']){
  await page.getByRole('button',{name:answer,exact:true}).click();await page.getByRole('button',{name:'Проверить',exact:true}).click();
  await page.getByRole('button',{name:/Далее|Завершить урок/}).click();
 }
 await page.getByRole('button',{name:'Вернуться к путешествию'}).click();
 await page.getByRole('button',{name:'История ошибок',exact:false}).click();
 await expect(page.getByRole('button',{name:'Нужно повторить · 1'})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('heading',{name:'Как сказать «Привет»?'})).toBeVisible();
 await page.getByRole('button',{name:'Повторить задания',exact:true}).click();
 await page.getByRole('button',{name:'Продолжить',exact:true}).click();
 await page.getByRole('button',{name:'Hello',exact:true}).click();await page.getByRole('button',{name:'Проверить',exact:true}).click();
 await page.getByRole('button',{name:'Завершить урок',exact:false}).click();
 await expect(page.getByText('Повторение сохранено.',{exact:false})).toBeVisible();
 await page.getByRole('button',{name:'Вернуться к путешествию'}).click();
 await expect(page.getByRole('button',{name:'Нужно повторить · 0'})).toBeVisible();
 await page.getByRole('button',{name:'Исправлено · 1'}).click();
 await page.getByText('Разобрать ответ',{exact:true}).click();
 await expect(page.getByText('Правильный ответ: Hello',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:testInfo.outputPath('review-history.png'),fullPage:true});
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});await page.reload();await context.setOffline(true);await page.reload();
 await page.getByRole('button',{name:'История ошибок',exact:false}).click();
 await page.getByRole('button',{name:'Исправлено · 1'}).click();
 await expect(page.getByRole('heading',{name:'Как сказать «Привет»?'})).toBeVisible();
});

test('смешанная тренировка: уровни и навыки, без заданий из незнакомого материала',async({page},testInfo)=>{
 await page.getByRole('button',{name:'История ошибок',exact:true}).click();
 await page.getByLabel('Уровень материала').selectOption('B2');
 await page.getByLabel('Режим тренировки').selectOption('mixed');
 await page.getByRole('button',{name:'Смешанная тренировка',exact:true}).click();
 await expect(page.getByRole('alert')).toContainText('пока нет доступных заданий');
 await page.getByRole('button',{name:'Профиль',exact:true}).filter({visible:true}).click();
 const selected=['A1','A2','B1','B2'].map(level=>lessons.find(lesson=>lesson.level===level)!);
 const events:StudyEvent[]=selected.map(lesson=>({id:crypto.randomUUID(),user:'local-learner',at:'2026-10-19T10:00:00.000Z',kind:'lesson',lesson:lesson.id,score:1,seconds:30,mistakes:[]}));
 await page.locator('input[type=file]').setInputFiles({name:'review-fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,user:'local-learner',events}))});
 await expect(page.getByRole('alert')).toContainText('объединена');
 await page.getByRole('button',{name:'Главная',exact:true}).filter({visible:true}).click();
 await page.getByRole('button',{name:'История ошибок',exact:true}).click();
 await page.getByLabel('Режим тренировки').selectOption('mixed');
 await page.getByLabel('Уровень материала').selectOption('B1');
 await page.getByLabel('Выбери навык для повторения').selectOption('read');
 await page.screenshot({path:testInfo.outputPath('review-controls.png'),fullPage:true});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.getByRole('button',{name:'Смешанная тренировка',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Смешанная тренировка'})).toBeVisible();
 await expect(page.getByText('Чередуем доступные навыки и уровни (B1)',{exact:false})).toBeVisible();
 await page.getByRole('button',{name:'Продолжить',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Прочитай и ответь'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Что случилось, когда зазвонил телефон?'})).toBeVisible();
});
