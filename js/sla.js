/**
 * SLA
 * Cálculo de tempo decorrido, pausa e situação do SLA.
 */

function elapsed(t){const end=t.resolvedAt||Date.now();let p=t.pausedTotal||0;if(t.pausedAt)p+=Date.now()-t.pausedAt;return end-t.created-p}
function sla(t){
  const lim=SLA[t.urg].s*H,el=elapsed(t);
  if(done(t))return{c:el<=lim?'ok':'bad',x:'Resolvido em '+dur(el)+(el<=lim?' (dentro do SLA)':' (fora do SLA)')};
  if(t.status==='aguardando')return{c:'pause',x:'Cronômetro pausado ('+dur(el)+' consumidos)'};
  const r=lim-el;return r<0?{c:'bad',x:'SLA estourado há '+dur(r)}:{c:r<lim*.25?'warn':'ok',x:'Restam '+dur(r)}
}
function firstResp(t){
  const lim=SLA[t.urg].r*H;
  if(t.firstResponseAt){const d=t.firstResponseAt-t.created;return{c:d<=lim?'ok':'bad',x:dur(d)+(d<=lim?' (no prazo)':' (fora do prazo)')}}
  const r=lim-(Date.now()-t.created);return r<0?{c:'bad',x:'Atrasada há '+dur(r)}:{c:'warn',x:'Pendente, prazo em '+dur(r)}
}
