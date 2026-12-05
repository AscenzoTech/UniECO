/* UniECO v0.2.6: mismo Apps Script, POST + JSONP, sin iframe */
(()=>{'use strict';
const KEY='unieco.enrollment.session.v1',BOOT='unieco.login.first.portal.v1', SNAP='unieco.portal.snapshot.v1', actions=new Set(['login','logout','portal','tema','progreso','evaluacion','asistente','transcribir']);
function backend(){
 const value=String(window.UE_AULA_CONFIG?.apiUrl||'');
 let u;try{u=new URL(value);}catch(_){throw Error('Conexión de Inducción ECO no configurada.');}
 if(u.protocol!=='https:'||u.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(u.pathname))throw Error('URL del motor no válida.');
 return u.href;
}
function session(){try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');return /^[a-f0-9-]{36}$/i.test(s?.token||'')?s:null;}catch(_){return null;}}
function clear(){sessionStorage.removeItem(KEY);sessionStorage.removeItem(BOOT);try{sessionStorage.removeItem(SNAP);}catch(_){}}
function store(data){if(!/^[a-f0-9-]{36}$/i.test(data?.token||''))throw Error('No se recibió sesión válida.');sessionStorage.setItem(KEY,JSON.stringify({token:data.token}));}
function connect(){backend();return Promise.resolve();}
function poll(id){
 return new Promise((resolve,reject)=>{
  const cb='UNE_CB_'+id.replace(/-/g,'');
  const url=new URL(backend());
  url.searchParams.set('vista','unieco_result');
  url.searchParams.set('id',id);
  url.searchParams.set('callback',cb);
  url.searchParams.set('_',String(Date.now()));
  const script=document.createElement('script');let ended=false;
  const done=(err,value)=>{if(ended)return;ended=true;clearTimeout(timer);script.remove();delete window[cb];if(err)reject(err);else resolve(value);};
  const timer=setTimeout(()=>done(Error('Apps Script no respondió.')),15000);
  window[cb]=d=>done(null,d);
  script.async=true;script.src=url.href;
  script.onerror=()=>done(Error('No se pudo leer la respuesta de Apps Script.'));
  script.onload=()=>setTimeout(()=>{if(!ended)done(Error('Code.gs debe actualizarse a v0.1.24.'));},150);
  document.head.append(script);
 });
}
function rememberPortal(data,token){
 if(!token||session()?.token!==token||!Array.isArray(data?.portal?.convocatorias))return;
 try{sessionStorage.setItem(SNAP,JSON.stringify({token,time:Date.now(),portal:data.portal,progreso:data.progreso||{}}));}catch(_){}
}
function cachedPortal(){
 try{const d=JSON.parse(sessionStorage.getItem(SNAP)||'null');if(!d||d.token!==session()?.token||!Array.isArray(d.portal?.convocatorias)||Date.now()-d.time>30*60000)return null;return {portal:d.portal,progreso:d.progreso||{}};}catch(_){return null;}
}
function rememberProgress(token,input,result){
 if(session()?.token!==token)return;
 try{
  const d=JSON.parse(sessionStorage.getItem(SNAP)||'null');
  if(!d||d.token!==token||!d.portal?.convocatorias?.some(c=>c.temas?.some(t=>t.id===input.idTema)))return;
  const old=d.progreso?.[input.idTema]||{};
  const completed=old.completed===true||result?.completado===true;
  const seconds=Math.max(Number(old.seconds)||0,Number(input.seconds)||0);
  const duration=Math.max(Number(old.duration)||0,Number(input.duration)||0);
  d.progreso={...d.progreso,[input.idTema]:{...old,seconds,duration,completed}};
  sessionStorage.setItem(SNAP,JSON.stringify(d));
 }catch(_){}
}
async function request(action,data={}){
 if(!actions.has(action))throw Error('Operación no permitida.');
 const s=session();
 if(action!=='login'&&!s)throw Error('Ingresa nuevamente con tu nómina.');
 const id=crypto.randomUUID();
 const body=JSON.stringify({requestId:id,action,payload:{...data,...(action==='login'?{}:{token:s.token})}});
 if(body.length>3100000)throw Error('Solicitud demasiado grande.');
 try{await fetch(backend(),{method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',cache:'no-store',headers:{'Content-Type':'text/plain;charset=UTF-8'},body});}
 catch(_){throw Error('No fue posible enviar la solicitud a Inducción ECO.');}
 const limit=Date.now()+95000;let delay=400,errors=0;
 while(Date.now()<limit){
  let response;
  try{response=await poll(id);errors=0;}
  catch(e){if(++errors>=3)throw e;await new Promise(r=>setTimeout(r,1000));continue;}
  if(response?.pending){await new Promise(r=>setTimeout(r,delay));delay=Math.min(6000,Math.round(delay*1.65));continue;}
  if(response?.ok!==true)throw Error(response?.error||'Apps Script rechazó la operación.');
  if(action==='portal')rememberPortal(response.data,s?.token);
  if(action==='progreso')rememberProgress(s?.token,data,response.data);
  return response.data;
 }
 throw Error('El servidor tardó demasiado. Verifica el estado antes de repetir la operación.');
}
async function login(nomina){
  sessionStorage.removeItem(BOOT);try{sessionStorage.removeItem(SNAP);}catch(_){}
  const d=await request('login',{nomina});
  store(d);rememberPortal(d,d.token);
  // El primer listado se recibió con la validación. Evitar volver a pedirlo
  // al cambiar de index.html a induccion.html (una sola lectura, una sola vez).
  try{sessionStorage.setItem(BOOT,JSON.stringify({token:d.token,time:Date.now(),portal:d.portal,progreso:d.progreso||{}}));}catch(_){}
  return d;
}
function firstPortal(){
  const raw=sessionStorage.getItem(BOOT);
  sessionStorage.removeItem(BOOT);
  if(!raw)return null;
  try{
    const d=JSON.parse(raw),s=session();
    if(!s||d.token!==s.token||Date.now()-Number(d.time)>90000||!d.portal?.convocatorias)return null;
    return {portal:d.portal,progreso:d.progreso||{}};
  }catch(_){return null;}
}
/* Progresión secuencial para el alumno. No hace consultas nuevas: utiliza
   temas, evaluaciones y avance que ya entrega el portal autenticado.
   Recursos sin video ni evaluación no detienen la secuencia. */
function courseSequence(portal,progreso={}){
 const conv=portal?.convocatorias?.[0];
 if(!conv||!Array.isArray(conv.temas))return [];
 const presencial=conv.modalidad==='Presencial';
 const visibles=conv.temas.filter(t=>presencial?Boolean(t.evaluacion):Boolean(t.video||t.manual||t.diapositivas||t.evaluacion||t.id==='IND-02'))
   .slice().sort((a,b)=>Number(a.orden||0)-Number(b.orden||0));
 let puedeEntrar=true;
 return visibles.map(t=>{
   const requisito=Boolean(t.evaluacion||(!presencial&&t.video));
   const concluido=t.evaluacion?Boolean(t.resultado):!presencial&&t.video?Boolean(progreso?.[t.id]?.completed):false;
   // Presencial: los exámenes son independientes y pueden presentarse en cualquier orden.
   // En línea: conservar los requisitos secuenciales de video y evaluación.
   const habilitado=presencial||puedeEntrar;
   if(!presencial&&requisito&&!concluido)puedeEntrar=false;
   return {tema:t,habilitado,concluido,requisito};
 });
}
async function logout(){try{if(session())await request('logout');}catch(_){}finally{clear();}}
window.UNE=Object.freeze({connect,request,login,logout,session,clear,backend,firstPortal,cachedPortal,courseSequence});
})();