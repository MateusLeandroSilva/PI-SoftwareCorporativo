/**
 * Telas
 * Renderização das telas (lista, dashboard, formulário e detalhe).
 */

function setDemoUser(userId){
  const user=USERS.find(u=>u.id===userId&&u.active);if(!user)return;
  ACTIVE_USER_ID=user.id;S={...S,userId:user.id,role:user.role,view:user.role==='admin'?'admin':'list',id:null,err:'',tab:'public',rate:0,confirmReset:false};
  render();
}
const go=(v,id)=>{S.view=v;S.id=id||null;S.err='';S.rate=0;S.tab='public';render()};
const uTag=u=>'<span class="tag u-'+u+'">'+SLA[u].n+'</span>';
const sTag=s=>'<span class="tag s s-'+s+'">'+ST[s]+'</span>';

function render(){
  const selector=$('demo-user');
  selector.innerHTML=USERS.filter(u=>u.active).map(u=>'<option value="'+esc(u.id)+'">'+esc(u.name)+' — '+esc(roleName(u.role))+'</option>').join('');
  selector.value=currentUser().id;
  $('who').innerHTML=whoHTML();
  $('app').innerHTML=S.view==='admin'?adminHTML():S.view==='new'?newHTML():S.view==='detail'?detailHTML():listHTML();
  if(S.view==='new')$('dyn').innerHTML=dynHTML();
}

function dashHTML(){
  const n=tickets.length,open=tickets.filter(t=>!done(t)).length;
  const res=tickets.filter(t=>t.resolvedAt),avg=res.length?res.reduce((a,t)=>a+elapsed(t),0)/res.length:0;
  const rt=tickets.filter(t=>t.rating),nota=rt.length?(rt.reduce((a,t)=>a+t.rating,0)/rt.length).toFixed(1)+' / 5':'—';
  const cnt={};tickets.forEach(t=>cnt[t.cat]=(cnt[t.cat]||0)+1);const mx=Math.max(...Object.values(cnt),1);
  const bars=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<div class="cat"><em>'+CATS[k].n+'</em><i style="width:'+v/mx*60+'%"></i>'+v+'</div>').join('');
  return '<div class="kpis"><div class="kpi"><b>'+n+'</b><span>Total de chamados</span></div><div class="kpi"><b>'+open+'</b><span>Em aberto</span></div><div class="kpi"><b>'+(res.length?dur(avg):'—')+'</b><span>Tempo médio de resolução</span></div><div class="kpi"><b>'+nota+'</b><span>Satisfação média ('+rt.length+' avaliações)</span></div></div><div class="card"><h2>Categorias mais acionadas</h2>'+bars+'</div>';
}

function listHTML(){
  const ti=S.role==='ti',admin=S.role==='admin';let list=(ti||admin)?[...tickets]:tickets.filter(t=>t.requester===currentUser().name);
  if(ti&&S.filter!=='todos')list=list.filter(t=>t.status===S.filter);
  const w={muito:0,urgente:1,normal:2};
  list.sort((a,b)=>(done(a)-done(b))||(w[a.urg]-w[b.urg])||(a.created-b.created));
  const chips=ti?'<div class="chips">'+['todos',...Object.keys(ST)].map(k=>'<button class="chip '+(S.filter===k?'on':'')+'" onclick="S.filter=\''+k+'\';render()">'+(k==='todos'?'Todos':ST[k])+'</button>').join('')+'</div>':'';
  const rows=list.map(t=>{const s=sla(t);return '<tr onclick="go(\'detail\','+t.id+')"><td>#'+t.id+'</td><td>'+esc(t.title)+'</td><td>'+CATS[t.cat].n+'</td><td>'+uTag(t.urg)+'</td><td>'+sTag(t.status)+'</td>'+(ti||admin?'<td>'+esc(t.requester)+'</td><td class="'+s.c+'">'+s.x+'</td><td>'+(esc(t.assignee)||'—')+'</td>':'<td>'+fmt(t.created)+'</td>')+'</tr>'}).join('')||'<tr><td colspan="8">Nenhum chamado encontrado.</td></tr>';
  return (ti?'<h1>Painel do Analista</h1>'+dashHTML():admin?'<h1>Visão do Administrador</h1>':'')+'<div class="bar"><h1 style="margin:0">'+(ti||admin?'Todos os chamados':'Meus chamados')+'</h1>'+(hasPermission('ticket:create')?'<button class="btn" onclick="go(\'new\')">+ Novo chamado</button>':'')+'</div>'+chips+'<div class="card tw" style="padding:0;margin-top:12px"><table><thead><tr><th>Nº</th><th>Assunto</th><th>Categoria</th><th>Urgência</th><th>Status</th>'+(ti||admin?'<th>Solicitante</th><th>SLA de solução</th><th>Responsável</th>':'<th>Aberto em</th>')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+(admin?'<div class="acts"><button class="btn sec" onclick="go(\'admin\')">Gerenciar perfis e permissões</button></div>':'');
}

function newHTML(){
  return '<div class="bar"><h1 style="margin:0">Novo chamado</h1><button class="btn sec" onclick="go(\'list\')">Voltar</button></div><div class="card" style="max-width:720px"><label style="margin-top:0">Assunto *</label><input type="text" id="f-title" placeholder="Resumo do problema"><label>Categoria *</label><select id="f-cat" onchange="pickCat(this.value)"><option value="">Selecione...</option>'+Object.entries(CATS).map(([k,c])=>'<option value="'+k+'"'+(S.cat===k?' selected':'')+'>'+c.n+'</option>').join('')+'</select><div id="dyn"></div><label>Descrição detalhada *</label><textarea id="f-desc" placeholder="O que aconteceu? Quando começou? Já tentou algo?"></textarea><label>Urgência *</label><div class="urg">'+Object.entries(SLA).map(([k,v])=>'<label class="uopt" style="--c:'+UC[k][0]+';--t:'+UC[k][1]+'"><input type="radio" name="urg" value="'+k+'"><span class="t">'+v.n+'<span class="chk"></span></span><span class="d">'+v.d+'</span><span class="sl">⏱ 1ª resposta em <b>'+(v.r<1?'15min':v.r+'h')+'</b> · solução em <b>'+v.s+'h</b></span></label>').join('')+'</div><div class="err" id="err"></div><div class="acts"><button class="btn" onclick="submitNew()">Abrir chamado</button><button class="btn sec" onclick="go(\'list\')">Cancelar</button></div></div>';
}

function detailHTML(){
  const t=get(S.id);
  if(!t)return '<div class="card">Chamado não encontrado.</div>';
  const ti=S.role==='ti',colab=S.role==='colab',s=sla(t),f=firstResp(t),c=CATS[t.cat];
  if(colab&&t.requester!==currentUser().name)return '<div class="card">Você não tem permissão para visualizar este chamado.</div>'; 
  const info='<div class="card"><div class="bar" style="margin-bottom:8px"><h2 style="margin:0">#'+t.id+' · '+esc(t.title)+'</h2></div><div class="row" style="margin:0 0 12px">'+uTag(t.urg)+sTag(t.status)+'</div><dl><dt>Categoria</dt><dd>'+c.n+'</dd><dt>'+c.f+'</dt><dd>'+esc(t.field)+'</dd><dt>Solicitante</dt><dd>'+esc(t.requester)+'</dd><dt>Responsável</dt><dd>'+(esc(t.assignee)||'Aguardando atendimento')+'</dd><dt>Aberto em</dt><dd>'+fmt(t.created)+' <small style="color:var(--mu)">(Brasília)</small></dd><dt>1ª resposta</dt><dd class="'+f.c+'">'+f.x+'</dd><dt>Solução</dt><dd class="'+s.c+'">'+s.x+'</dd><dt>Prazo SLA</dt><dd>1ª resposta '+(SLA[t.urg].r<1?'15min':SLA[t.urg].r+'h')+' · solução '+SLA[t.urg].s+'h</dd>'+(t.rating?'<dt>Avaliação</dt><dd>'+'★'.repeat(t.rating)+'☆'.repeat(5-t.rating)+(t.ratingTxt?' "'+esc(t.ratingTxt)+'"':'')+'</dd>':'')+'</dl><p style="margin:12px 0 0">'+esc(t.desc)+'</p></div>';
  let side=info;
  if(ti&&!done(t)){
    side+='<div class="card"><h2>Ações do analista</h2><div class="acts" style="margin-top:0">'+({aberto:'<button class="btn" onclick="act(\'assumir\')">Assumir chamado</button>',atendimento:'<button class="btn warn" onclick="act(\'aguardar\')">Aguardar retorno (pausa SLA)</button><button class="btn ok" onclick="act(\'resolver\')">Marcar como resolvido</button>',aguardando:'<button class="btn" onclick="act(\'retomar\')">Retomar atendimento</button><button class="btn ok" onclick="act(\'resolver\')">Marcar como resolvido</button>'}[t.status]||'')+'</div><label>Reclassificar urgência</label><div class="row" style="margin-top:0"><select id="nu">'+Object.entries(SLA).map(([k,v])=>'<option value="'+k+'"'+(k===t.urg?' selected':'')+'>'+v.n+'</option>').join('')+'</select><input type="text" id="jus" placeholder="Justificativa (obrigatória)"><button class="btn sec" onclick="reclass()">Aplicar</button></div></div>';
  }
  if(ti&&t.status==='resolvido')side+='<div class="card"><div class="acts" style="margin-top:0"><button class="btn" onclick="act(\'fechar\')">Fechar chamado</button><button class="btn sec" onclick="act(\'reabrir\')">Reabrir</button></div></div>';
  if(colab&&t.status==='resolvido'&&t.requester===currentUser().name)side+='<div class="card"><h2>Avalie o atendimento</h2><div class="stars">'+[1,2,3,4,5].map(n=>'<button class="'+(S.rate>=n?'on':'')+'" onclick="setRate('+n+')">★</button>').join('')+'</div><textarea id="rt" placeholder="Comentário (opcional)" style="min-height:50px"></textarea><div class="acts"><button class="btn ok" onclick="closeWithRating()">Confirmar solução e fechar</button><button class="btn sec" onclick="reopenColab()">O problema persiste</button></div></div>';

  const msgs=t.msgs.filter(m=>ti||m.t!=='internal').map(m=>{
    if(m.a==='sys')return '<div class="sys">'+esc(m.x)+' · '+fmt(m.at)+'</div>';
    const mine=(ti&&m.a==='ti')||(!ti&&m.a==='colab');
    const who=m.a==='ti'?ANALYST+' (TI)':t.requester;
    return '<div class="msg '+(mine?'me ':'')+(m.t==='internal'?'int':'')+'"><small>'+(m.t==='internal'?'<span class="lb">🔒 Nota interna do TI</span> · ':(m.a==='ti'?'<b>Resposta ao funcionário</b> · ':''))+esc(who)+' · '+fmt(m.at)+'</small>'+esc(m.x)+'</div>';
  }).join('');
  let comp='';
  if((ti||colab)&&t.status!=='fechado'&&!(t.status==='resolvido'&&!ti)){
    comp=(ti?'<div class="tabs"><button class="'+(S.tab==='public'?'on':'')+'" onclick="S.tab=\'public\';render()">Resposta ao funcionário</button><button class="'+(S.tab==='internal'?'on':'')+'" onclick="S.tab=\'internal\';render()">Nota interna (só TI)</button></div>':'')+'<textarea id="txt" placeholder="'+(ti&&S.tab==='internal'?'Nota visível apenas para o TI...':'Escreva sua mensagem...')+'" style="margin-top:'+(ti?0:10)+'px"></textarea><div class="err">'+esc(S.err)+'</div><div class="acts"><button class="btn" onclick="sendMsg()">'+(ti&&S.tab==='internal'?'Salvar nota':'Enviar mensagem')+'</button></div>'+(ti?'<small style="color:var(--mu)">Para pausar o SLA ou resolver, escreva a mensagem acima e use os botões de ação.</small>':'');
  }
  return '<div class="bar"><button class="btn sec" onclick="go(\'list\')">← Voltar</button></div><div class="grid"><div>'+side+'</div><div class="card"><h2>Conversa e histórico</h2>'+msgs+comp+'</div></div>';
}

/* Cabeçalho e painel administrativo demonstrativo */
function whoHTML(){
  const user=currentUser();
  const reset=S.confirmReset
    ?'<span style="margin-left:12px">Resetar os dados de exemplo? <button class="btn warn" style="padding:4px 12px;margin-left:6px" onclick="resetData()">Sim</button> <button class="btn sec" style="padding:4px 12px" onclick="S.confirmReset=false;render()">Não</button></span>'
    :hasPermission('settings:manage')?'<button class="lnk" onclick="S.confirmReset=true;render()">Resetar dados de exemplo</button>':'';
  return esc(user.name)+' ('+esc(roleName(user.role))+')'+reset;
}

function adminHTML(){
  if(!hasPermission('user:manage'))return '<div class="card">Acesso não autorizado.</div>';
  const users=USERS.map(u=>'<tr><td>'+esc(u.name)+'</td><td>'+esc(u.email)+'</td><td>'+esc(roleName(u.role))+'</td><td>'+(u.active?'Ativo':'Inativo')+'</td></tr>').join('');
  const roles=Object.entries(ROLES).map(([key,role])=>'<div class="card"><h2>'+esc(role.name)+'</h2><p class="muted">Permissões atribuídas:</p><ul>'+role.permissions.map(p=>'<li><code>'+esc(p)+'</code></li>').join('')+'</ul></div>').join('');
  return '<div class="bar"><h1 style="margin:0">Usuários e perfis cadastrados</h1><button class="btn sec" onclick="go(\'list\')">Voltar aos chamados</button></div><div class="alert"><b>Ambiente demonstrativo:</b> os usuários e permissões abaixo são exemplos locais. Nesta etapa, a tela apenas apresenta a estrutura cadastrada; criação e edição de usuários ainda não estão disponíveis. Não existe autenticação ou autorização segura no servidor.</div><div class="card"><h2>Usuários cadastrados no protótipo</h2><div class="tw"><table><thead><tr><th>Nome</th><th>Identificação demonstrativa</th><th>Perfil</th><th>Status</th></tr></thead><tbody>'+users+'</tbody></table></div></div><h2>Perfis e permissões</h2><div class="grid">'+roles+'</div>';
}
