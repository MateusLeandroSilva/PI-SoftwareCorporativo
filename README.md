# Service Desk de TI

Sistema interno de chamados de manutenção de TI, feito em **HTML5, CSS3 e JavaScript puro** (sem frameworks), rodando direto no navegador.

## Problema que resolve
Centraliza as solicitações de suporte técnico, eliminando pedidos informais e falta de contexto, e ajuda a priorizar o que é crítico por meio de urgência e SLA.

## Perfis
- **Colaborador:** abre chamados, acompanha o status, troca mensagens com o TI e avalia o atendimento (1 a 5 estrelas).
- **Analista de TI:** gerencia a fila, assume chamados, pausa o SLA, registra notas internas, reclassifica urgência e acompanha o dashboard.

## Regras de negócio
| Categoria | Campo obrigatório |
|---|---|
| Hardware | Número de patrimônio ou etiqueta |
| Software | Programa ou sistema afetado |
| Contas e Acessos | Setor ou perfil de acesso espelho |
| Senhas | Matrícula ou e-mail (com alerta de autoatendimento antes) |
| Periféricos | Localização física ou modelo do item |

| Urgência | 1ª resposta | Solução |
|---|---|---|
| Normal | 4h | 24h |
| Urgente | 1h | 8h |
| Muito Urgente | 15min | 4h |

**Status:** Aberto → Em Atendimento → Aguardando Retorno (pausa o SLA) → Resolvido → Fechado.
A reclassificação de urgência pelo analista exige justificativa.

## Estrutura
```
service-desk-ti/
├── index.html          # estrutura da página
├── css/
│   └── style.css       # estilos
└── js/
    ├── config.js       # categorias, SLA, status, usuários
    ├── storage.js      # dados de exemplo e localStorage
    ├── state.js        # estado da interface e utilitários
    ├── sla.js          # cálculo de SLA e pausas
    ├── actions.js      # regras de negócio e ações
    ├── views.js        # renderização das telas
    └── main.js         # inicialização
```
A ordem dos `<script>` no `index.html` importa, pois os arquivos compartilham o escopo global.

## Como executar
Abra o `index.html` no navegador (duplo clique). Os dados ficam no `localStorage`; use "Resetar dados de exemplo" no cabeçalho para recomeçar.

## Limitações e próximos passos
- Perfis simulados e dados apenas no navegador: para uso real, adicionar login e back-end com banco de dados.
- Ideias: busca, filtro por categoria, exportação CSV, anexos e notificações por e-mail.
