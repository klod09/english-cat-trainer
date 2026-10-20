import {test,expect} from '@playwright/test';
test('четыре пейзажа карты и векторные награды доступны без внешних картинок',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Мобильные размеры покрыты основными сценариями карты');
 await page.goto('/');await page.getByRole('button',{name:'Начать на этом устройстве'}).click();await page.getByRole('button',{name:'Этапы',exact:true}).filter({visible:true}).click();
 for(const level of ['A1','A2','B1','B2']){
  await page.getByRole('group',{name:'Уровень обучения'}).getByRole('button',{name:new RegExp(`^${level}`)}).click();
  const map=page.getByRole('region',{name:`Карта ${level}: первый урок внизу`});
  await expect(map).toHaveAttribute('data-level',level);
  expect(await map.evaluate(element=>getComputedStyle(element).backgroundImage)).toContain(level==='A1'?'landscape.svg':`landscape-${level.toLowerCase()}.svg`);
  await expect(map.locator('.treasure-art').first()).toBeAttached();
  await page.screenshot({path:info.outputPath(`map-${level}.png`),fullPage:true});
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
