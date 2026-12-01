Guia de Validação — Etapa 1: Usuários e Perfis

*Projeto:* Sistema de Gerenciamento de Chamados de Suporte Tecnológico

 1. Objetivo

Este documento apresenta os procedimentos para validação das funcionalidades relacionadas aos perfis de usuário do protótipo.

A verificação tem como finalidade demonstrar as diferentes interfaces, operações disponíveis e regras de acesso previstas para cada perfil.

2. Como executar a aplicação

1. Acesse o repositório do projeto no GitHub.
2. Faça o download dos arquivos em formato ZIP.
3. Extraia o conteúdo em uma pasta.
4. Abra o arquivo index.html em um navegador.
5. No cabeçalho da aplicação, localize o seletor *Usuário de demonstração*.
6. Selecione o perfil desejado para iniciar a verificação.

Não é necessário instalar programas adicionais ou configurar um servidor.

 3. Usuários demonstrativos

O protótipo disponibiliza os seguintes usuários para demonstração:

| Usuário | Perfil |
|---|---|
| Mariana Souza | Colaborador |
| Carlos Lima | Analista de TI |
| Patricia Oliveira | Administrador |

A seleção permite visualizar as interfaces e funcionalidades associadas a cada perfil.

4. Procedimentos de validação

4.1. Perfil Colaborador

Selecione *Mariana Souza — Colaborador*.

Verifique se é possível:

- Visualizar os chamados vinculados ao colaborador.
- Abrir um novo chamado.
- Informar assunto, categoria, descrição e urgência.
- Acompanhar o status das solicitações.
- Enviar mensagens relacionadas aos chamados.
- Avaliar o atendimento recebido.

*Resultado esperado:* o colaborador deve visualizar suas próprias solicitações e ter acesso às operações destinadas a esse perfil.

4.2. Perfil Analista de TI

Selecione *Carlos Lima — Analista de TI*.

Verifique se é possível:

- Visualizar a fila geral de chamados.
- Consultar o painel de indicadores.
- Assumir chamados para atendimento.
- Alterar o status das solicitações.
- Modificar a prioridade mediante justificativa.
- Registrar mensagens e observações internas.
- Registrar a solução dos chamados.
- Finalizar atendimentos.

*Resultado esperado:* o analista deve visualizar as solicitações gerais e ter acesso às operações de gerenciamento e atendimento.

4.3. Perfil Administrador

Selecione *Patricia Oliveira — Administrador*.

Verifique a apresentação da interface administrativa, observando:

- Lista demonstrativa de usuários.
- Perfis associados aos usuários.
- Informações sobre permissões.

*Resultado esperado:* a aplicação deve apresentar a interface demonstrativa de administração.

*Observação:* essa tela tem finalidade ilustrativa. Ela não representa um sistema completo de gerenciamento de usuários e permissões.

4.4. Verificação das permissões

Selecione o perfil *Colaborador* e tente acessar uma operação exclusiva do Analista de TI.

*Resultado esperado:* a regra de permissão implementada no protótipo deve impedir a execução da operação exclusiva.

Essa verificação demonstra o comportamento das regras de acesso no contexto da aplicação.

5. Limitações técnicas e de segurança

A seleção de usuários é uma simulação destinada à apresentação acadêmica.

O protótipo não possui:

- Autenticação real por senha.
- Gerenciamento seguro de sessões.
- Autorização executada no servidor.
- Banco de dados centralizado.
- Proteção contra alterações diretas no JavaScript ou nos dados armazenados localmente.

Os dados são armazenados por meio do localStorage do navegador e podem ser modificados ou removidos localmente.

Portanto, as regras de acesso demonstradas não devem ser consideradas mecanismos suficientes para proteger informações em um ambiente empresarial real.

O protótipo não deve ser utilizado com dados reais ou em produção.

6. Considerações finais

A validação permite demonstrar o funcionamento das interfaces e das operações previstas para os perfis de Colaborador, Analista de TI e Administrador.

Os procedimentos também permitem observar as limitações da implementação atual e identificar melhorias necessárias para uma futura evolução do sistema, especialmente em relação à autenticação, autorização, armazenamento centralizado e auditoria.