# Sistema de Gerenciamento de Chamados de Suporte Tecnológico

**Projeto Integrado — Análise e Desenvolvimento de Sistemas**

Sistema web desenvolvido como protótipo acadêmico para organizar e acompanhar solicitações de suporte tecnológico em um ambiente empresarial.

O projeto propõe substituir solicitações informais de suporte por um fluxo estruturado de abertura, classificação, priorização e acompanhamento de chamados.

> ⚠️ **Protótipo acadêmico.** Não utilize para armazenar informações reais nem em ambiente de produção.

---

## Sumário

1. [Sobre o projeto](#1-sobre-o-projeto)
2. [Objetivos](#2-objetivos)
3. [Tecnologias utilizadas](#3-tecnologias-utilizadas)
4. [Perfis de utilização](#4-perfis-de-utilização)
5. [Funcionalidades implementadas](#5-funcionalidades-implementadas)
6. [Regras de SLA](#6-regras-de-sla)
7. [Fluxo de atendimento](#7-fluxo-de-atendimento)
8. [Estrutura do projeto](#8-estrutura-do-projeto)
9. [Como executar](#9-como-executar)
10. [Documentação de validação](#10-documentação-de-validação)
11. [Limitações técnicas e melhorias futuras](#11-limitações-técnicas-e-melhorias-futuras)
12. [Considerações finais](#12-considerações-finais)

---

## 1. Sobre o projeto

O sistema foi desenvolvido a partir de um diagnóstico realizado em um ambiente empresarial, no qual as solicitações de suporte tecnológico eram feitas principalmente de maneira presencial ou por telefone.

A ausência de um processo centralizado dificulta o acompanhamento das solicitações, a organização das prioridades e a consulta ao histórico dos atendimentos.

Diante desse cenário, foi desenvolvido um protótipo de **Service Desk** para demonstrar como essas atividades podem ser organizadas por meio de um sistema de chamados.

## 2. Objetivos

- Centralizar as solicitações de suporte tecnológico.
- Registrar e acompanhar chamados.
- Classificar solicitações por categoria e urgência.
- Estabelecer prazos de atendimento por meio de SLA.
- Organizar as atividades do Analista de TI.
- Demonstrar diferentes funcionalidades conforme o perfil de usuário.

## 3. Tecnologias utilizadas

| Tecnologia   | Aplicação                                  |
| ------------ | ------------------------------------------ |
| HTML5        | Estrutura das páginas                      |
| CSS3         | Estilização e organização visual           |
| JavaScript   | Funcionalidades e regras de negócio        |
| LocalStorage | Armazenamento local dos dados no navegador |

O projeto utiliza tecnologias web nativas, **sem dependência de frameworks**.

## 4. Perfis de utilização

O protótipo apresenta três perfis demonstrativos:

### Colaborador

- Abrir novos chamados.
- Consultar os próprios chamados.
- Acompanhar o andamento das solicitações.
- Enviar mensagens.
- Avaliar o atendimento.

### Analista de TI

- Consultar a fila geral de chamados.
- Assumir solicitações.
- Alterar status e prioridade.
- Registrar mensagens e observações internas.
- Registrar soluções.
- Acompanhar indicadores no painel gerencial.

### Administrador

- Consultar a interface demonstrativa de usuários, perfis e permissões.

> **Observação:** os perfis são simulados para fins acadêmicos. A aplicação não possui autenticação real nem gerenciamento seguro de permissões.

## 5. Funcionalidades implementadas

- Abertura e acompanhamento de chamados.
- Classificação por categorias.
- Campos adicionais conforme a categoria selecionada.
- Definição de urgência.
- Controle demonstrativo de SLA.
- Alteração do status dos chamados.
- Mensagens entre colaborador e analista.
- Registro de observações internas.
- Registro de solução e encerramento.
- Avaliação do atendimento.
- Painel com indicadores gerenciais.
- Interfaces demonstrativas para diferentes perfis.

### Categorias disponíveis

- Hardware
- Software
- Contas e Acessos
- Senhas
- Periféricos

## 6. Regras de SLA

O protótipo utiliza os seguintes prazos de referência:

| Urgência      | Primeira resposta | Solução  |
| ------------- | ----------------- | -------- |
| Normal        | 4 horas           | 24 horas |
| Urgente       | 1 hora            | 8 horas  |
| Muito Urgente | 15 minutos        | 4 horas  |

- O status **Aguardando Retorno** suspende a contagem do SLA no fluxo demonstrativo.
- A reclassificação da urgência pelo Analista de TI exige uma **justificativa**.

## 7. Fluxo de atendimento

O fluxo de status previsto no sistema é:

```
Aberto → Em Atendimento → Aguardando Retorno → Resolvido → Fechado
```

Esse fluxo permite acompanhar as etapas de atendimento desde o registro da solicitação até seu encerramento.

## 8. Estrutura do projeto

```
service-desk-ti/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── config.js
│   ├── storage.js
│   ├── state.js
│   ├── sla.js
│   ├── actions.js
│   ├── views.js
│   └── main.js
│
├── GUIA_DE_TESTE_ETAPA_1.md
└── README.md
```

### Organização dos arquivos JavaScript

| Arquivo      | Responsabilidade                                   |
| ------------ | -------------------------------------------------- |
| `config.js`  | Configurações, categorias, SLA, status e usuários  |
| `storage.js` | Dados demonstrativos e armazenamento local         |
| `state.js`   | Estado da aplicação e funções auxiliares           |
| `sla.js`     | Cálculos e controle de prazos                      |
| `actions.js` | Ações e regras de negócio                          |
| `views.js`   | Renderização das interfaces                        |
| `main.js`    | Inicialização da aplicação                         |

> **Importante:** a ordem de carregamento dos arquivos JavaScript no `index.html` deve ser preservada, pois os módulos compartilham o escopo global.

## 9. Como executar

1. Acesse o repositório no GitHub.
2. Faça o download do projeto em formato ZIP.
3. Extraia os arquivos.
4. Abra o arquivo `index.html` em um navegador.
5. Utilize o seletor **Usuário de demonstração** para alternar entre os perfis disponíveis.

Não é necessário instalar dependências ou configurar um servidor para executar o protótipo.

## 10. Documentação de validação

O arquivo [`GUIA_DE_TESTE_ETAPA_1.md`](GUIA_DE_TESTE_ETAPA_1.md) apresenta os procedimentos para verificar as funcionalidades dos perfis de usuário e as limitações da aplicação.

## 11. Limitações técnicas e melhorias futuras

O projeto é um protótipo acadêmico executado inteiramente no navegador.

### Limitações atuais

- Não possui autenticação real por senha.
- Não utiliza servidor ou banco de dados centralizado.
- Os perfis e as permissões são simulados no JavaScript.
- Os dados são armazenados localmente no navegador.
- Não possui mecanismos de auditoria protegidos no servidor.

### Evoluções previstas

- Implementação de autenticação individual.
- Controle de acesso no servidor.
- Banco de dados centralizado.
- Registro de auditoria protegido.
- Comunicação segura por HTTPS.
- Estratégias de backup e recuperação de dados.

> O protótipo **não deve** ser utilizado para armazenar informações reais ou em ambiente de produção.

## 12. Considerações finais

O desenvolvimento do projeto permitiu aplicar conceitos de desenvolvimento web, organização de processos, regras de negócio, gerenciamento de chamados e segurança da informação.

A solução demonstra como a centralização das solicitações pode contribuir para a organização do suporte tecnológico e apresenta possibilidades de evolução para um sistema mais completo.
