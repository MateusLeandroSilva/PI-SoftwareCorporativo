/**
 * Ponto de entrada: primeira renderização e atualização periódica dos cronômetros de SLA.
 */

render();
setInterval(()=>{if(S.view==='list'||(S.view==='detail'&&!document.activeElement.matches('textarea,input')))render()},60000);

/* Relógio em tempo real, no horário de Brasília */
function tickClock(){
  const d=new Date().toLocaleString('pt-BR',{timeZone:TZ,dateStyle:'short',timeStyle:'medium'});
  $('clock').innerHTML='Brasília: <b>'+d+'</b>';
}
tickClock();setInterval(tickClock,1000);
