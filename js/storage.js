/**
 * Dados e persistência
 * Dados de exemplo e persistência em localStorage.
 */

function seed(){
  const n=Date.now(),m=(a,t,x,at)=>({a,t,x,at});
  return [
   {id:1001,title:'Notebook não liga após queda de energia',desc:'Ontem houve queda de luz e hoje o notebook não dá sinal de vida. Tenho atendimento a clientes hoje.',cat:'hardware',field:'PAT-04521',urg:'muito',status:'atendimento',requester:ME,assignee:ANALYST,created:n-2.5*H,firstResponseAt:n-2.4*H,pausedTotal:0,
    msgs:[m('sys','','Chamado aberto por '+ME,n-2.5*H),m('ti','public','Olá, Mariana! Assumi seu chamado. Pode testar outra tomada e outro carregador?',n-2.4*H),m('colab','public','Testei, continua sem ligar. Nenhuma luz acende.',n-2.2*H),m('ti','internal','Provável falha na fonte/placa por pico de energia. Separar notebook reserva do estoque.',n-2*H)]},
   {id:1002,title:'Esqueci a senha do sistema de ponto',desc:'Não consigo entrar no sistema de ponto desde segunda.',cat:'senhas',field:'004512',urg:'normal',status:'aberto',requester:ME,assignee:'',created:n-1*H,pausedTotal:0,msgs:[m('sys','','Chamado aberto por '+ME,n-1*H)]},
   {id:1003,title:'Excel fecha sozinho ao abrir planilha de vendas',desc:'Planilha de comissões fecha o Excel ao abrir. Outras planilhas funcionam.',cat:'software',field:'Microsoft Excel 365',urg:'urgente',status:'aguardando',requester:'Roberto Alves',assignee:ANALYST,created:n-5*H,firstResponseAt:n-4.5*H,pausedAt:n-2*H,pausedTotal:0,
    msgs:[m('sys','','Chamado aberto por Roberto Alves',n-5*H),m('ti','public','Roberto, pode enviar o arquivo da planilha para testarmos aqui?',n-2*H),m('ti','internal','Suspeita de macro corrompida. Aguardando arquivo para reproduzir.',n-2*H)]},
   {id:1004,title:'Mouse sem fio parou de funcionar',desc:'O mouse não responde, mesmo com pilha nova.',cat:'perifericos',field:'3º andar, Marketing (Logitech M170)',urg:'normal',status:'resolvido',requester:ME,assignee:ANALYST,created:n-20*H,firstResponseAt:n-19*H,resolvedAt:n-3*H,pausedTotal:0,
    msgs:[m('sys','','Chamado aberto por '+ME,n-20*H),m('ti','public','Fui até sua mesa e troquei o receptor USB por um novo. Pode confirmar se está tudo certo?',n-3*H),m('sys','','Status: Resolvido por '+ANALYST,n-3*H)]},
   {id:1005,title:'Acesso à pasta compartilhada do Financeiro',desc:'Preciso de acesso à pasta Relatórios, igual ao perfil da colega Paula.',cat:'acessos',field:'Financeiro / perfil espelho: paula.dias',urg:'urgente',status:'fechado',requester:'Juliana Prado',assignee:ANALYST,created:n-72*H,firstResponseAt:n-71.5*H,resolvedAt:n-69*H,closedAt:n-68*H,pausedTotal:0,rating:5,ratingTxt:'Atendimento rápido!',
    msgs:[m('sys','','Chamado aberto por Juliana Prado',n-72*H),m('ti','public','Acesso liberado conforme o perfil espelho. Pode validar?',n-69*H),m('colab','public','Funcionou, obrigada!',n-68.5*H),m('sys','','Status: Fechado',n-68*H)]}
  ];
}
let tickets=load();
function load(){try{const r=localStorage.getItem(KEY);if(r){const d=JSON.parse(r);if(Array.isArray(d)&&d.length)return d}}catch(e){}return seed()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(tickets))}catch(e){}}
function resetData(){tickets=seed();save();S.view='list';S.id=null;S.confirmReset=false;render()}
