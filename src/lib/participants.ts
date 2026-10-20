import {z} from 'zod';
import {cloud} from './cloud';

export const avatars = {
 cat: {icon:'🐈',label:'Рыжик'}, happy:{icon:'😺',label:'Весёлый кот'},
 love:{icon:'😻',label:'Влюблённый кот'}, cool:{icon:'😎',label:'Кот в очках'},
 sleepy:{icon:'😴',label:'Сонный кот'}, tiger:{icon:'🐯',label:'Тигрёнок'},
} as const;
export const avatarSchema=z.enum(['cat','happy','love','cool','sleepy','tiger']);
export const sharedProfileSchema=z.object({name:z.string().trim().min(1).max(40),avatar:avatarSchema});
export const participantSchema=z.object({id:z.string().uuid(),name:z.string().max(40),role:z.enum(['admin','learner']),avatar:avatarSchema});
export type Participant=z.infer<typeof participantSchema>;
export const invitationSchema=z.object({id:z.string().uuid(),email:z.string().email(),expires_at:z.string().datetime({offset:true}),accepted_by:z.string().uuid().nullable()});
export type Invitation=z.infer<typeof invitationSchema>;
export function invitationStatus(invitation:Invitation,now=Date.now()){
 return invitation.accepted_by?'registered':Date.parse(invitation.expires_at)>now?'pending':'inactive';
}
function connection(){if(!cloud)throw Error('Облачные участники пока не подключены');if(!navigator.onLine)throw Error('Для управления участниками нужен интернет');return cloud;}
export async function loadParticipants(user:string){
 const client=connection();
 const {data,error}=await client.rpc('cat_participants');if(error)throw Error('Не удалось загрузить участников. Попробуйте ещё раз или обратитесь к владельцу приложения.');
 const directory=z.array(participantSchema).max(3).safeParse(data);
 if(!directory.success)throw Error('Не удалось прочитать список участников. Обратитесь к владельцу приложения.');
 const participants=directory.data;
 const own=participants.find(p=>p.id===user);if(!own)throw Error('Войдите в аккаунт участника повторно');
 let invitations:Invitation[]=[];
 if(own.role==='admin'){
  // Будущие резервы должны оставаться видимыми даже при длинной истории отмен.
  const result=await client.from('invitations').select('id,email,expires_at,accepted_by').order('expires_at',{ascending:false}).limit(100);
  if(result.error)throw Error('Не удалось загрузить приглашения. Попробуйте ещё раз.');
  const parsed=z.array(invitationSchema).safeParse(result.data);
  if(!parsed.success)throw Error('Не удалось прочитать список приглашений. Обратитесь к владельцу приложения.');
  invitations=parsed.data;
 }
 return {participants,invitations};
}
export async function saveSharedProfile(input:z.input<typeof sharedProfileSchema>){
 const profile=sharedProfileSchema.parse(input),client=connection();
 const {error}=await client.rpc('cat_update_profile',{profile_name:profile.name,profile_avatar:profile.avatar});
 if(error)throw Error('Не удалось сохранить общий профиль. Попробуйте ещё раз.');
}
export async function cancelInvitation(id:string){
 z.string().uuid().parse(id);const {data,error}=await connection().rpc('cat_cancel_invitation',{invitation_id:id});
 if(error)throw Error('Не удалось отменить приглашение. Возможно, участник уже зарегистрирован. Обновите список.');
 return data===true;
}
export async function inviteParticipant(email:string){
 const normalized=z.string().trim().toLowerCase().email().max(254).parse(email);
 const {error}=await connection().functions.invoke('cat-invite',{body:{email:normalized}});
 if(error)throw Error('Отправка не подтверждена. Обновите список: место могло остаться зарезервировано. Владелец может проверить почтовую службу.');
}
