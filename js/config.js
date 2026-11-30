/**
 * Configuração e regras de negócio.
 * Os usuários abaixo são contas demonstrativas para apresentação do protótipo.
 * Não representam autenticação real nem devem ser usados em produção.
 */

const KEY='servicedesk_v1', H=3600000;
const USERS=[
  {id:'demo-colab',name:'Mariana Souza',role:'colab',email:'mariana@empresa.demo',active:true},
  {id:'demo-ti',name:'Carlos Lima',role:'ti',email:'carlos.ti@empresa.demo',active:true},
  {id:'demo-admin',name:'Patricia Oliveira',role:'admin',email:'patricia.admin@empresa.demo',active:true}
];
const ROLES={
  colab:{name:'Colaborador',permissions:['ticket:create','ticket:read:own','ticket:message:own','ticket:rate:own']},
  ti:{name:'Analista de TI',permissions:['ticket:read:all','ticket:assign','ticket:update','ticket:message:all','ticket:reclassify','dashboard:read']},
  admin:{name:'Administrador',permissions:['ticket:create','ticket:read:own','ticket:read:all','user:manage','permission:manage','audit:read','settings:manage']}
};
let ACTIVE_USER_ID='demo-colab';
const currentUser=()=>USERS.find(u=>u.id===ACTIVE_USER_ID)||USERS[0];
const hasPermission=p=>!!(ROLES[currentUser().role]?.permissions||[]).includes(p);
const roleName=r=>ROLES[r]?.name||'Usuário';
let ME='Mariana Souza', ANALYST='Carlos Lima'; // nomes fixos dos dados demonstrativos legados
const SLA={normal:{n:'Normal',r:4,s:24,d:'Não impede o trabalho diário'},urgente:{n:'Urgente',r:1,s:8,d:'Prejudica a produtividade, há alternativa temporária'},muito:{n:'Muito Urgente',r:.25,s:4,d:'Paralisação total ou falha crítica para vários usuários'}};
const CATS={
  hardware:{n:'Hardware',f:'Número de patrimônio ou etiqueta da máquina',p:'ex.: PAT-04521'},
  software:{n:'Software',f:'Nome do programa ou sistema afetado',p:'ex.: ERP, Excel, VPN'},
  acessos:{n:'Contas e Acessos',f:'Setor ou perfil de acesso espelho',p:'ex.: Financeiro / usuário joao.silva'},
  senhas:{n:'Senhas',f:'Matrícula ou e-mail corporativo',p:'ex.: 004512 ou nome@empresa.com'},
  perifericos:{n:'Periféricos',f:'Localização física (andar/setor) ou modelo do item',p:'ex.: 3º andar, RH, ou Dell KB216'}
};
const UC={normal:['#16A34A','#F0FDF4'],urgente:['#EA580C','#FFF7ED'],muito:['#DC2626','#FEF2F2']}; // [cor, fundo] de cada urgência
const TZ='America/Sao_Paulo'; // todos os horários seguem Brasília
const ST={aberto:'Aberto',atendimento:'Em Atendimento',aguardando:'Aguardando Retorno',resolvido:'Resolvido',fechado:'Fechado'};
const LINK_SENHA='https://senha.suaempresa.com.br';
