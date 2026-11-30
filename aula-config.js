/* UniECO · una sola aplicación de alumnos, mismo proyecto Apps Script.
   La URL del despliegue /exec se entrega desde la vista alumno de Inducción ECO
   y se conserva SOLO en la pestaña actual. No se guardan claves de IA aquí. */
(function(){'use strict';
 const key='unieco.induction.api.v1';
 const valid=value=>{
  try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash;}
  catch(_){return false;}
 };
 const page=new URL(location.href),provided=page.searchParams.get('api')||'';
 let endpoint='';
 if(valid(provided)){
  endpoint=provided;sessionStorage.setItem(key,endpoint);
  page.searchParams.delete('api');
  history.replaceState(history.state,'',page.pathname+page.search+page.hash);
 }else{
  const saved=sessionStorage.getItem(key)||'';
  if(valid(saved))endpoint=saved;
 }
 window.UE_AULA_CONFIG=Object.freeze({apiUrl:endpoint||null,avatarApiUrl:null});
})();
