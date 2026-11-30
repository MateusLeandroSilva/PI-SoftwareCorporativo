/**
 * Estado da interface
 * Estado da UI e funções utilitárias (formatação, escape de HTML).
 */

let S={confirmReset:false,role:'colab',userId:'demo-colab',view:'list',id:null,filter:'todos',cat:'',pwAck:false,tab:'public',rate:0,err:''};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=ms=>new Date(ms).toLocaleString('pt-BR',{timeZone:TZ,day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'});
function dur(ms){const m=Math.round(Math.abs(ms)/60000);if(m<60)return m+'min';const h=Math.floor(m/60);if(h<48)return h+'h'+(m%60?' '+(m%60)+'min':'');return Math.floor(h/24)+'d '+(h%24)+'h'}
const get=id=>tickets.find(t=>t.id===id);
const done=t=>t.status==='resolvido'||t.status==='fechado';
function requirePermission(permission){if(hasPermission(permission))return true;S.err='Seu perfil não possui permissão para realizar esta operação.';render();return false;}
