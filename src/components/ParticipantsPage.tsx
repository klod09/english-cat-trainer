import {useEffect,useRef,useState} from 'react';
import {Users,RefreshCw,Mail} from 'lucide-react';
import {avatars,loadParticipants,saveSharedProfile,cancelInvitation,inviteParticipant,invitationStatus,
 type Participant,type Invitation} from '../lib/participants';

export function ParticipantsPage({user,localName,online}:{user:string;localName:string;online:boolean}){
 const [participants,setParticipants]=useState<Participant[]>([]),[invitations,setInvitations]=useState<Invitation[]>([]);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const [name,setName]=useState(''),[avatar,setAvatar]=useState<Participant['avatar']>('cat'),[email,setEmail]=useState('');
 const generation=useRef(0),local=user==='local-learner';
 async function refresh(){
  const request=++generation.current;
  setLoading(true);setError('');setParticipants([]);setInvitations([]);
  try{
   const data=await loadParticipants(user);
   if(request!==generation.current)return;
   setParticipants(data.participants);setInvitations(data.invitations);
   const own=data.participants.find(p=>p.id===user)!;setName(own.name);setAvatar(own.avatar);
  }catch(err){if(request===generation.current)setError(err instanceof Error?err.message:'Не удалось загрузить участников');}
  finally{if(request===generation.current)setLoading(false);}
 }
 useEffect(()=>{
  if(local||!online){setLoading(false);setParticipants([]);setInvitations([]);setError('');}
  else void refresh();
  return()=>{generation.current++;};
 },[user,online]);
 async function action(work:()=>Promise<unknown>,success:string){
  const request=generation.current;setBusy(true);setError('');setMessage('');
  try{await work();if(request===generation.current){setMessage(success);await refresh();}}
  catch(err){if(request===generation.current){await refresh();setError(err instanceof Error?err.message:'Действие не выполнено');}}
  finally{setBusy(false);}
 }
 const own=participants.find(p=>p.id===user),admin=own?.role==='admin';
 const reserved=invitations.filter(i=>invitationStatus(i)==='pending').length;
 return <>
  <div className="page-heading"><div><span className="eyebrow">УЧИМСЯ РЯДОМ</span><h1>Участники</h1><p>До трёх личных аккаунтов. У каждого — свой учебный путь.</p></div><Users className="heading-icon"/></div>
  <section className="card"><h3>Что видят другие</h3><p>Только имя, выбранный аватар и роль. Твои уроки, результаты и словарь доступны только тебе.</p></section>
  {local?<section className="card participant-local"><span className="avatar large">🐈</span><h2>{localName||'Друг'}</h2><p>Ты учишься на этом устройстве. Общие участники и приглашения появятся после подключения облачных аккаунтов.</p></section>
   :!online?<section className="card" role="status"><h3>Участники доступны с интернетом</h3><p>Продолжай учиться офлайн. Список и управление приглашениями появятся, когда вернётся связь.</p></section>
   :<>
    <div className="participants-toolbar"><p>{loading?'Загружаем участников…':`Участников: ${participants.length} из 3${admin?` · Зарезервировано: ${reserved}`:''}`}</p><button className="secondary" disabled={loading||busy} onClick={()=>void refresh()}><RefreshCw size={17}/>Обновить список</button></div>
    {error&&<p role="alert" className="notice">{error}</p>}{message&&<p role="status" className="notice">{message}</p>}
    {!loading&&participants.length>0&&<>
     <div className="participants-grid">{participants.map(p=><article className="card participant-card" key={p.id}><span className="avatar large" aria-label={avatars[p.avatar].label}>{avatars[p.avatar].icon}</span><h2>{p.name}</h2><p>{p.role==='admin'?'Администратор':'Участник'}{p.id===user?' · Это ты':''}</p></article>)}</div>
     <form className="card settings-card" onSubmit={ev=>{ev.preventDefault();void action(()=>saveSharedProfile({name,avatar}),'Общий профиль сохранён');}}>
      <h3>Как тебя видят участники</h3><p>Эти имя и аватар видны всем участникам. Личное приветствие на главной меняется в разделе «Профиль».</p>
      <label className="field">Имя для участников<input required maxLength={40} value={name} disabled={busy} onChange={ev=>setName(ev.target.value)}/></label>
      <fieldset className="avatar-picker" disabled={busy}><legend>Выбери аватар</legend>{Object.entries(avatars).map(([id,item])=><label key={id}><input type="radio" name="shared-avatar" value={id} checked={avatar===id} onChange={()=>setAvatar(id as Participant['avatar'])}/><span aria-hidden="true">{item.icon}</span><span className="avatar-label">{item.label}</span></label>)}</fieldset>
      <button className="primary" disabled={busy||!name.trim()}>{busy?'Сохраняем…':'Сохранить общий профиль'}</button>
     </form>
     {admin?<section className="card settings-card"><h3><Mail size={20}/> Приглашения</h3><p>Три места включают аккаунты и действующие приглашения. Неиспользованное приглашение можно отменить, освободив место.</p>
      <form onSubmit={ev=>{ev.preventDefault();void action(()=>inviteParticipant(email),'Отправка приглашения подтверждена почтовой службой');}}>
       <label className="field">Email нового участника<input type="email" required maxLength={254} value={email} disabled={busy||participants.length+reserved>=3} onChange={ev=>setEmail(ev.target.value)}/></label>
       <button className="secondary" disabled={busy||!email.trim()||participants.length+reserved>=3}>Отправить приглашение</button>
      </form>
      {participants.length+reserved>=3&&<p role="status">Все три места заняты или зарезервированы.</p>}
      {!invitations.length?<p>Приглашений пока нет.</p>:<ul className="invitation-list">{invitations.map(invitation=>{
       const status=invitationStatus(invitation);
       return <li key={invitation.id}><div><strong>{invitation.email}</strong><p>{status==='registered'?'Аккаунт создан':status==='pending'?`Ожидает регистрации · до ${new Date(invitation.expires_at).toLocaleDateString('ru-RU')}`:'Не действует'}</p></div>{status==='pending'&&<button className="secondary" disabled={busy} aria-label={`Отменить приглашение ${invitation.email}`} onClick={()=>void action(()=>cancelInvitation(invitation.id),'Список приглашений обновлён')}>Отменить приглашение</button>}</li>;
      })}</ul>}
      <p className="muted">Отмена освобождает резерв места. Она не удаляет уже созданный аккаунт. Если отправка письма не удалась, обнови список и отмени оставшийся резерв.</p>
     </section>:<section className="card"><p>Приглашениями управляет администратор. Почта приглашённых доступна только ему.</p></section>}
    </>}
   </>}
 </>;
}
