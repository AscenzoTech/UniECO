/* UniECO · configuración de conexión con Inducción ECO.
   GitHub Pages es la única entrada del alumno.
   Este es el URL público del despliegue EXISTENTE de Apps Script (no es una clave).
   Nóminas, inscripciones y resultados se validan solamente en Apps Script. */
(function(){'use strict';
 const API_URL="https://script.google.com/macros/s/AKfycbwQOiX4cNALpHFuMoHaidIt33gRdiD2fbAqW2ocS6pHUsaq_j1KrH4Wv7PN7EUZuJiy/exec";
 const page=new URL(location.href);
 if(page.searchParams.has('api')){
  page.searchParams.delete('api');
  history.replaceState(history.state,'',page.pathname+page.search+page.hash);
 }
 // Descartar configuraciones anteriores de pruebas y usar siempre el despliegue oficial.
 try{sessionStorage.removeItem('unieco.induction.api.v1');}catch(_){}
 window.UE_AULA_CONFIG=Object.freeze({apiUrl:API_URL,avatarApiUrl:null});
})();
