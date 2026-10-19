import{it,expect,vi,beforeEach}from'vitest';
const cache=vi.hoisted(()=>new Map());
vi.mock('../src/lib/storage',()=>({cachedSource:vi.fn(async(key:string,value?:unknown)=>{if(value!==undefined)cache.set(key,value);return cache.get(key)}),readEvents:vi.fn(),saveEvents:vi.fn()}));
import{dictionary,refreshDictionary}from'../src/lib/cloud';
beforeEach(()=>{cache.clear();vi.unstubAllGlobals()});
it('Сохраняет атрибуцию и повторно использует свежий ответ',async()=>{const fetch=vi.fn().mockResolvedValue(Response.json([{phonetic:'/test/',meanings:[{definitions:[{definition:'a greeting'}]}],sourceUrls:['https://en.wiktionary.org/wiki/hello'],license:{name:'CC BY-SA 3.0',url:'https://creativecommons.org/licenses/by-sa/3.0/'}}]));vi.stubGlobal('fetch',fetch);expect((await dictionary('hello')).license).toBe('CC BY-SA 3.0');await dictionary('hello');expect(fetch).toHaveBeenCalledTimes(1);expect(cache.has('hello')).toBe(true)});
it('Не сохраняет ответ без информации о лицензии',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(Response.json([{meanings:[]}])));await dictionary('unknown');expect(cache.has('unknown')).toBe(false)});
it('Отказ сети не становится успешной загрузкой',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('Forbidden',{status:403})));await expect(dictionary('hello')).rejects.toThrow('временно недоступен');expect(cache.size).toBe(0)});
it('Обновление имеет ограничение 3 запроса',async()=>{const fetch=vi.fn().mockImplementation(()=>Promise.resolve(Response.json([{license:{name:'CC BY-SA',url:'https://example.com/license'}}])));vi.stubGlobal('fetch',fetch);await refreshDictionary(['one','two','three','four']);expect(fetch).toHaveBeenCalledTimes(3)});
