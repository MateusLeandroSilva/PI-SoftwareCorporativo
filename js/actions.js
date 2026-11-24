/**
 * Ações sobre chamados
 * Regras de negócio: mudar status, mensagens, reclassificar, avaliar, abrir chamado.
 */

function addMsg(t,a,type,text){t.msgs.push({a,t:type,x:text,at:Date.now()})}
function setStatus(t,s){
  const n=Date.now();
  if(t.status==='aguardando'&&s!=='aguardando'){t.pausedTotal=(t.pausedTotal||0)+(n-t.pausedAt);t.pausedAt=null}
  if(s==='aguardando')t.pausedAt=n;
  if(s==='resolvido')t.resolvedAt=n;
  if(s==='fechado')t.closedAt=n;
  if(t.status==='resolvido'&&(s==='atendimento')){t.resolvedAt=null}
  t.status=s;addMsg(t,'sys','','Status: '+ST[s]+(s==='atendimento'||s==='resolvido'||s==='aguardando'?' por '+ANALYST:''));
}
function act(a){
  const t=get(S.id);if(!t)return;const box=$('txt');const txt=box?box.value.trim():'';S.err='';
  if(a==='assumir'){t.assignee=ANALYST;t.firstResponseAt=t.firstResponseAt||Date.now();setStatus(t,'atendimento');addMsg(t,'ti','public','Olá! Meu nome é '+ANALYST+' e assumi o seu chamado.')}
  else if(a==='aguardar'||a==='resolver'){
    if(!txt){S.err=a==='aguardar'?'Escreva a mensagem ao funcionário (o que você precisa dele) antes de pausar.':'Descreva a solução aplicada no campo de mensagem antes de resolver.';return render()}
    t.firstResponseAt=t.firstResponseAt||Date.now();addMsg(t,'ti','public',txt);setStatus(t,a==='aguardar'?'aguardando':'resolvido')}
  else if(a==='retomar')setStatus(t,'atendimento');
  else if(a==='fechar')setStatus(t,'fechado');
  else if(a==='reabrir'){setStatus(t,'atendimento')}
  save();render();
}
function sendMsg(){
  const t=get(S.id),txt=$('txt').value.trim();if(!txt)return;
  if(S.role==='ti'){
    const internal=S.tab==='internal';
    if(!internal)t.firstResponseAt=t.firstResponseAt||Date.now();
    addMsg(t,'ti',internal?'internal':'public',txt);
  }else{
    addMsg(t,'colab','public',txt);
    if(t.status==='aguardando')setStatus(t,'atendimento');
  }
  save();render();
}
function reclass(){
  const t=get(S.id),n=$('nu').value,j=$('jus').value.trim();
  if(n===t.urg){S.err='Escolha uma urgência diferente da atual.';return render()}
  if(!j){S.err='A justificativa é obrigatória para reclassificar a urgência.';return render()}
  addMsg(t,'sys','','Urgência alterada de '+SLA[t.urg].n+' para '+SLA[n].n+' por '+ANALYST+'. Justificativa: '+j);
  t.urg=n;save();S.err='';render();
}
function setRate(n){S.rate=n;render()}
function closeWithRating(){
  const t=get(S.id);if(!S.rate){S.err='Escolha de 1 a 5 estrelas para avaliar o atendimento.';return render()}
  t.rating=S.rate;t.ratingTxt=$('rt').value.trim();S.rate=0;setStatus(t,'fechado');save();render();
}
function reopenColab(){const t=get(S.id);addMsg(t,'colab','public','Reabri o chamado: o problema persiste.');setStatus(t,'atendimento');save();render()}

function submitNew(){
  const g=id=>($(id)?.value||'').trim(),u=document.querySelector('input[name=urg]:checked');
  const title=g('f-title'),desc=g('f-desc'),cat=g('f-cat'),field=g('f-field');
  if(!title||!desc||!cat||!u)return fail('Preencha assunto, descrição, categoria e urgência.');
  if(cat==='senhas'&&!S.pwAck)return fail('Confirme que já tentou a redefinição de senha por autoatendimento.');
  if(!field)return fail('O campo "'+CATS[cat].f+'" é obrigatório para esta categoria.');
  const id=Math.max(...tickets.map(t=>t.id),1000)+1;
  tickets.push({id,title,desc,cat,field,urg:u.value,status:'aberto',requester:ME,assignee:'',created:Date.now(),pausedTotal:0,msgs:[{a:'sys',t:'',x:'Chamado aberto por '+ME,at:Date.now()}]});
  save();S={...S,view:'detail',id,cat:'',pwAck:false,err:''};render();
}
function fail(m){$('err').textContent=m}
function pickCat(v){S.cat=v;S.pwAck=false;$('dyn').innerHTML=dynHTML()}
function ackPw(){S.pwAck=true;$('dyn').innerHTML=dynHTML()}
function dynHTML(){
  const c=CATS[S.cat];if(!c)return '';
  let h='';
  if(S.cat==='senhas'&&!S.pwAck)return '<div class="alert"><b>Antes de abrir um chamado:</b> você pode redefinir sua senha sozinho, sem esperar o TI.<div class="acts"><a class="btn" href="'+LINK_SENHA+'" target="_blank" rel="noopener" style="text-decoration:none">Redefinir minha senha</a><button type="button" class="btn sec" onclick="ackPw()">Já tentei, quero abrir o chamado</button></div></div>';
  return h+'<label>'+c.f+' *</label><input type="text" id="f-field" placeholder="'+esc(c.p)+'">';
}

/* ===== Nome do usuário (Colaborador / Analista) ===== */
function saveName(){
  const v=$('nm').value.trim();if(!v)return;
  const ti=S.role==='ti',old=ti?ANALYST:ME;
  if(v!==old){
    if(ti)ANALYST=v;else ME=v;
    tickets.forEach(t=>{
      if(t.assignee===old)t.assignee=v;
      if(t.requester===old)t.requester=v;
      t.msgs.forEach(m=>{m.x=m.x.split(old).join(v)});
    });
    try{localStorage.setItem('servicedesk_prefs',JSON.stringify({me:ME,analyst:ANALYST}))}catch(e){}
    save();
  }
  S.editName=false;render();
}
