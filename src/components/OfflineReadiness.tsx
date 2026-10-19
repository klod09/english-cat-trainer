import {useEffect,useState} from 'react';
import {offlineReport,type OfflineReport} from '../lib/offline';

export function OfflineReadiness(){
 const [report,setReport]=useState<OfflineReport|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 async function refresh(){setBusy(true);try{setReport(await offlineReport());setMessage('');}catch{setMessage('Не удалось проверить хранилище. Прогресс можно сохранить через экспорт JSON.');}finally{setBusy(false);}}
 useEffect(()=>{void refresh();},[]);
 async function protect(){setBusy(true);try{if(!navigator.storage?.persist){setMessage('Браузер не поддерживает запрос постоянного хранения. Сохраняй резервные копии.');return;}const granted=await navigator.storage.persist();setMessage(granted?'Браузер разрешил постоянное хранение. Резервные копии всё равно полезны.':'Браузер пока не разрешил постоянное хранение. Это не удаляет твой прогресс.');setReport(await offlineReport());}catch{setMessage('Не удалось запросить постоянное хранение. Можно продолжать обучение и сохранять резервные копии.');}finally{setBusy(false);}}
 return <section className="card settings-card" aria-label="Готовность к офлайн"><h3>Готовность к офлайн</h3>
  {report?<><ul><li>Оболочка приложения: {report.worker?'установлена':'ещё не установлена'}</li><li>Эта вкладка: {report.controlled?'под управлением офлайн-оболочки':'может потребоваться перезагрузка'}</li><li>Файлов приложения в кэше: {report.cacheFiles}</li><li>Основные файлы курса: {report.shell?'обнаружены':'пока не подтверждены'}</li></ul>{report.storage&&<p>Данные этого сайта: около {(report.storage.usage/1048576).toFixed(1)} МБ. Доступная квота браузера: около {(report.storage.quota/1048576).toFixed(0)} МБ. Эти числа могут меняться.</p>}<p>Постоянное хранение: {report.persistent===undefined?'не поддерживается':report.persistent?'разрешено':'не подтверждено'}.</p></>:<p>Проверяем файлы и хранилище…</p>}
  <div className="inline-actions"><button className="secondary" disabled={busy} onClick={()=>void refresh()}>Проверить офлайн-файлы</button><button className="secondary" disabled={busy} onClick={()=>void protect()}>Защитить локальное хранение</button></div>{message&&<p role="status">{message}</p>}
  <p>Первый запуск и установка оболочки требуют интернета. После установки перезагрузи приложение, отключи сеть и открой урок. Локальный английский голос проверяется отдельно ниже. Очистка данных сайта удаляет прогресс и черновики; не полагайся только на кэш.</p>
 </section>;
}
