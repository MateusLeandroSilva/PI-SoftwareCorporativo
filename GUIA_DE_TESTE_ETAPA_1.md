# Guia de teste — Etapa 1: usuários e perfis

## Como abrir
1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador.
3. No cabeçalho, use o seletor **Usuário de demonstração** para alternar entre os perfis.

## Usuários demonstrativos
- Mariana Souza — Colaborador.
- Carlos Lima — Analista de TI.
- Patricia Oliveira — Administrador.

## O que testar
1. Como Colaborador, confira que aparecem apenas os chamados da própria pessoa e que é possível abrir um chamado.
2. Como Analista de TI, confira a fila completa, o painel e as ações de atendimento.
3. Como Administrador, confira a lista geral e a tela com os usuários e as permissões definidas.
4. Tente acionar uma operação exclusiva do Analista enquanto estiver no perfil Colaborador: a regra de permissão do protótipo deve bloquear a operação.

## Limitação importante
A seleção de usuário é apenas uma simulação para apresentação acadêmica. Não há senha, autenticação real, sessão segura nem autorização no servidor. Como a aplicação é executada no navegador e usa `localStorage`, um usuário com conhecimento técnico pode alterar o JavaScript ou os dados locais. Não utilizar com informações reais ou em produção.
