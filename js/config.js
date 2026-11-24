/**
 * Configuração e regras de negócio
 * Constantes: categorias, SLA, status e usuários simulados.
 */

const KEY='servicedesk_v1', H=3600000;
let ME='Mariana Souza', ANALYST='Carlos Lima'; // nomes editáveis pela interface
try{const p=JSON.parse(localStorage.getItem('servicedesk_prefs')||'{}');if(p.me)ME=p.me;if(p.analyst)ANALYST=p.analyst}catch(e){}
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
