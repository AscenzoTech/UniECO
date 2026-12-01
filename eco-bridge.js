/* UniECO · puente seguro de mensajes entre GitHub Pages y Apps Script.
   El código se ejecuta solo en el navegador. No incluye datos académicos ni claves. */
(()=>{'use strict';
const KEY='unieco.enrollment.session.v1';
const TRUSTED=/^https:\/\/(?:script\.google\.com|[a-z0-9.-]+\.googleusercontent\.com)$/i;
let frame=null,peer=null,peerOrigin='',ready=false,promise=null,nonce='',counter=0;
const pending=new Map();
function backend(){
 const u=String(window.UE_AULA_CONFIG?.apiUrl||'').trim();
 if(!u)throw Error('La conexión de UniECO con Inducción ECO todavía no está configurada.');
 let url;try{url=new URL(u)}catch(_){throw Error('La dirección del servidor es inválida.');}
 if(url.protocol!=='https:'||url.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/(exec|dev)$/.test(url.pathname))
   throw Error('La dirección del servidor debe ser un despliegue HTTPS de Google Apps Script.');
 return url;
}
function session(){
 try{const x=JSON.parse(sessionStorage.getItem(KEY)||'null');
  return x&&/^[a-f0-9-]{36}$/i.test(String(x.token||''))?x:null;
 }catch(_){return null;}
}
function clear(){sessionStorage.removeItem(KEY);}
function store(data){if(!data||!data.token)throw Error('No se recibió sesión de acceso.');sessionStorage.setItem(KEY,JSON.stringify({token:data.token}));}
function connect(){
 if(ready)return Promise.resolve();
 if(promise)return promise;
 const url=backend();nonce=crypto.randomUUID();url.searchParams.set('vista','unieco_bridge');url.searchParams.set('nonce',nonce);
 frame=document.createElement('iframe');frame.title='Comunicación con Inducción ECO';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0;z-index:-1';frame.src=url.href;
 promise=new Promise((resolve,reject)=>{
  let frameLoaded=false;const timer=setTimeout(()=>{if(!ready){promise=null;reject(Error(frameLoaded?'La página de conexión se cargó, pero no respondió al portal de GitHub. Revisa que el enlace de diagnóstico muestre «Conexión UniECO» y no el panel administrativo.':'Safari no permitió cargar el puente de Apps Script. Comprueba el despliegue y el acceso desde este navegador.'));}},20000);
  function listener(e){const d=e.data||{};if(!TRUSTED.test(e.origin)||d.source!=='UNE_BRIDGE'||d.nonce!==nonce)return;
   if(d.type==='ready'){peer=e.source;peerOrigin=e.origin;ready=true;clearTimeout(timer);resolve();return;}
   if(d.type==='response'){
    const p=pending.get(d.id);if(!p)return;pending.delete(d.id);clearTimeout(p.timer);
    d.payload?.ok?p.resolve(d.payload.data):p.reject(Error(d.payload?.error||'No se pudo completar la operación.'));
   }
  }
  window.addEventListener('message',listener);
  frame.addEventListener('load',()=>{frameLoaded=true;},{once:true});
  frame.addEventListener('error',()=>{clearTimeout(timer);reject(Error('No se pudo cargar el puente de Apps Script.'));},{once:true});
  document.body.append(frame);
 });
 return promise;
}
async function request(action,data={}){
 await connect();
 if(!peer||!peerOrigin)throw Error('No hay conexión activa.');
 const s=session();
 if(action!=='login'&&!s)throw Error('Ingresa nuevamente con tu nómina.');
 const id=++counter;
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{pending.delete(id);reject(Error('El servidor no respondió. Intenta nuevamente.'));},75000);
  pending.set(id,{resolve,reject,timer});
  peer.postMessage({source:'UNE_PORTAL',nonce,type:'request',id,action,payload:{...data,...(action==='login'?{}:{token:s.token})}},peerOrigin);
 });
}
async function login(nomina){const data=await request('login',{nomina});store(data);return data;}
async function logout(){try{if(session())await request('logout');}catch(_){}finally{clear();}}
window.UNE=Object.freeze({connect,request,login,logout,session,clear,backend});
})();
