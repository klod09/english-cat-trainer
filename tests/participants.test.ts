import {afterEach,beforeEach,expect,it,vi} from 'vitest';
const mock=vi.hoisted(()=>({rpc:vi.fn(),from:vi.fn(),select:vi.fn(),order:vi.fn(),limit:vi.fn(),invoke:vi.fn()}));
vi.mock('../src/lib/cloud',()=>({cloud:{rpc:mock.rpc,from:mock.from,functions:{invoke:mock.invoke}}}));
import {loadParticipants,saveSharedProfile,cancelInvitation,inviteParticipant,invitationStatus,type Invitation} from '../src/lib/participants';
const user='10000000-0000-4000-8000-000000000001';
const id='10000000-0000-4000-8000-000000000002';
const participant={id:user,name:'Рыжик',role:'learner',avatar:'cat'};
const invitation:Invitation={id,email:'friend@example.com',expires_at:'2026-10-26T10:00:00Z',accepted_by:null};
beforeEach(()=>{
 vi.resetAllMocks();vi.stubGlobal('navigator',{onLine:true});
 mock.rpc.mockResolvedValue({data:[participant],error:null});
 mock.from.mockReturnValue({select:mock.select});mock.select.mockReturnValue({order:mock.order});mock.order.mockReturnValue({limit:mock.limit});
 mock.limit.mockResolvedValue({data:[invitation],error:null});mock.invoke.mockResolvedValue({error:null});
});
afterEach(()=>vi.unstubAllGlobals());

it('обычный участник загружает общие поля без запроса приглашений',async()=>{
 mock.rpc.mockResolvedValue({data:[{...participant,email:'secret@example.com',progress:{score:100}}],error:null});
 expect(await loadParticipants(user)).toEqual({participants:[participant],invitations:[]});
 expect(mock.from).not.toHaveBeenCalled();
});
it('администратор запрашивает только нужные поля приглашений',async()=>{
 mock.rpc.mockResolvedValue({data:[{...participant,role:'admin'}],error:null});
 expect((await loadParticipants(user)).invitations).toEqual([invitation]);
 expect(mock.from).toHaveBeenCalledExactlyOnceWith('invitations');
 expect(mock.select).toHaveBeenCalledExactlyOnceWith('id,email,expires_at,accepted_by');
 expect(mock.order).toHaveBeenCalledWith('expires_at',{ascending:false});
 expect(mock.limit).toHaveBeenCalledWith(100);
});
it('отклоняет каталог без текущего пользователя',async()=>{
 await expect(loadParticipants(id)).rejects.toThrow('повторно');expect(mock.from).not.toHaveBeenCalled();
});
it.each([
 {data:[{...participant,avatar:'https://evil.example/image.svg'}]},
 {data:[{...participant,role:'superadmin'}]},
 {data:Array.from({length:4},()=>participant)},{data:null},
])('отклоняет недопустимый каталог %# без показа сырых данных',async ({data})=>{
 mock.rpc.mockResolvedValue({data,error:null});
 await expect(loadParticipants(user)).rejects.toThrow('Не удалось прочитать');
});
it('ошибка серверного списка даёт понятное сообщение',async()=>{
 mock.rpc.mockResolvedValue({data:null,error:{message:'database internals'}});
 await expect(loadParticipants(user)).rejects.toThrow('Не удалось загрузить участников');
});
it('не выдаёт ошибку чтения приглашений за пустой список',async()=>{
 mock.rpc.mockResolvedValue({data:[{...participant,role:'admin'}],error:null});
 mock.limit.mockResolvedValue({data:null,error:{message:'failure'}});
 await expect(loadParticipants(user)).rejects.toThrow('Не удалось загрузить приглашения');
});
it('сохраняет общее имя и аватар без передачи UUID или роли',async()=>{
 mock.rpc.mockResolvedValue({error:null});
 await saveSharedProfile({name:'  Мурка ',avatar:'love'});
 expect(mock.rpc).toHaveBeenCalledExactlyOnceWith('cat_update_profile',{profile_name:'Мурка',profile_avatar:'love'});
});
it('проверяет профиль до обращения к серверу',async()=>{
 for(const profile of [{name:'   ',avatar:'cat'},{name:'x'.repeat(41),avatar:'cat'},{name:'Valid',avatar:'url'}]){
  await expect(saveSharedProfile(profile as Parameters<typeof saveSharedProfile>[0])).rejects.toThrow();
 }
 expect(mock.rpc).not.toHaveBeenCalled();
});
it('отмена передаёт только проверенный идентификатор, учитывает уже неактивный резерв',async()=>{
 await expect(cancelInvitation('invalid')).rejects.toThrow();expect(mock.rpc).not.toHaveBeenCalled();
 mock.rpc.mockResolvedValueOnce({data:true,error:null}).mockResolvedValueOnce({data:false,error:null});
 expect(await cancelInvitation(id)).toBe(true);expect(await cancelInvitation(id)).toBe(false);
 expect(mock.rpc).toHaveBeenCalledWith('cat_cancel_invitation',{invitation_id:id});
});
it('приглашение нормализует почту и не обещает отправку при ошибке SMTP',async()=>{
 await inviteParticipant(' Friend@Example.com ');
 expect(mock.invoke).toHaveBeenCalledExactlyOnceWith('cat-invite',{body:{email:'friend@example.com'}});
 mock.invoke.mockResolvedValue({error:new Error('SMTP failure')});
 await expect(inviteParticipant(invitation.email)).rejects.toThrow('место могло остаться зарезервировано');
});
it('не обращается к серверу офлайн',async()=>{
 vi.stubGlobal('navigator',{onLine:false});
 await expect(loadParticipants(user)).rejects.toThrow('интернет');
 await expect(saveSharedProfile({name:'Мурка',avatar:'cat'})).rejects.toThrow('интернет');
 await expect(cancelInvitation(id)).rejects.toThrow('интернет');
 await expect(inviteParticipant(invitation.email)).rejects.toThrow('интернет');
 expect(mock.rpc).not.toHaveBeenCalled();expect(mock.invoke).not.toHaveBeenCalled();
});
it('истёкшие и принятые приглашения не занимают резервное место',()=>{
 const now=Date.parse('2026-10-26T10:00:00Z');
 expect(invitationStatus(invitation,now-1)).toBe('pending');
 expect(invitationStatus(invitation,now)).toBe('inactive');
 expect(invitationStatus({...invitation,accepted_by:user},now+1)).toBe('registered');
});
