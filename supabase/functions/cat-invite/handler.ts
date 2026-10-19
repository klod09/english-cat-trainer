type Config={url:string;anon:string;service:string;origin:string};
export function createHandler(config:Config,request:typeof fetch=fetch){return async(req:Request)=>{
 const cors={'Access-Control-Allow-Origin':config.origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};
 const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
 if(req.headers.get('origin')!==config.origin)return reply({error:'Недопустимый источник запроса'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});if(req.method!=='POST')return reply({error:'Требуется POST'},405);
 const auth=req.headers.get('authorization')??'';if(!/^Bearer \S+$/.test(auth))return reply({error:'Войдите в аккаунт'},401);
 try{
 const identity=await request(config.url+'/auth/v1/user',{headers:{apikey:config.anon,Authorization:auth}});
 if(!identity.ok)return reply({error:'Сессия недействительна'},401);const user=await identity.json();if(!user.email_confirmed_at)return reply({error:'Подтвердите почту'},403);
 const body=await req.json();const email=String(body.email??'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return reply({error:'Проверьте email'},400);
 const reservation=await request(config.url+'/rest/v1/rpc/reserve_invitation',{method:'POST',headers:{apikey:config.anon,Authorization:auth,'Content-Type':'application/json'},body:JSON.stringify({invite_email:email})});
 if(!reservation.ok)return reply({error:(await reservation.json()).message??'Не удалось зарезервировать место'},403);
 const mail=await request(config.url+'/auth/v1/invite?redirect_to='+encodeURIComponent(config.origin),{method:'POST',headers:{apikey:config.service,Authorization:'Bearer '+config.service,'Content-Type':'application/json'},body:JSON.stringify({email})});
 if(!mail.ok)return reply({error:'Почтовый сервис не подтвердил отправку. Место остаётся зарезервировано; проверьте SMTP и повторите.'},502);
 return reply({sent:true});
 }catch{return reply({error:'Сервис приглашений временно недоступен'},503);}
};}
