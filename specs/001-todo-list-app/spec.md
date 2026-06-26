# Feature Specification: TODO-LIST App

**Feature Branch**: `001-todo-list-app`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "TODO-LIST app com estimativa de data de termino, histórico de tarefas terminadas, com label do projeto, com design simples e limpo."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Criar e Gerenciar Tarefas (Priority: P1)

O usuário acessa o aplicativo e pode criar novas tarefas informando um título,
uma estimativa de data de término e uma label de projeto. O usuário pode
visualizar todas as tarefas ativas, editá-las e excluí-las conforme necessário.

**Why this priority**: É a funcionalidade central do app. Sem ela, nenhuma
outra história tem valor.

**Independent Test**: Pode ser testada criando uma tarefa com título, data e
label, verificando que ela aparece na lista de tarefas ativas — entrega valor
imediato de organização pessoal.

**Acceptance Scenarios**:

1. **Given** a lista de tarefas está vazia, **When** o usuário cria uma tarefa
   com título "Revisar relatório", data de término "2026-07-01" e label
   "Trabalho", **Then** a tarefa aparece na lista de tarefas ativas com todos
   os campos preenchidos.
2. **Given** uma tarefa existe na lista, **When** o usuário clica em "Editar",
   **Then** o item da tarefa se transforma em um formulário editável inline
   (na mesma posição da lista), os campos ficam editáveis, e ao salvar a
   tarefa é atualizada e o item retorna ao modo de exibição normal.
3. **Given** uma tarefa existe na lista, **When** o usuário a exclui,
   **Then** a tarefa é removida permanentemente da lista ativa.
4. **Given** uma tarefa tem data de término no passado, **When** o usuário
   visualiza a lista, **Then** a tarefa é destacada visualmente como atrasada.

---

### User Story 2 - Concluir Tarefas e Visualizar Histórico (Priority: P2)

O usuário pode marcar uma tarefa como concluída. As tarefas concluídas são
movidas para um histórico acessível separadamente, onde o usuário pode ver
quando cada tarefa foi finalizada.

**Why this priority**: Marcar tarefas como feitas e manter um registro de
progresso é o segundo maior valor do app após criá-las.

**Independent Test**: Pode ser testada marcando uma tarefa como concluída e
verificando que ela aparece no histórico com o timestamp de conclusão.

**Acceptance Scenarios**:

1. **Given** uma tarefa ativa existe, **When** o usuário a marca como
   concluída, **Then** a tarefa é removida da lista ativa e adicionada ao
   histórico com a data e hora de conclusão.
2. **Given** o histórico de tarefas existe, **When** o usuário acessa a
   seção de histórico, **Then** todas as tarefas concluídas são exibidas
   com título, label de projeto, data de término original e data de conclusão.
3. **Given** o histórico tem múltiplas tarefas, **When** o usuário visualiza
   o histórico, **Then** as tarefas são exibidas em ordem cronológica
   decrescente (mais recentes primeiro).

---

### User Story 3 - Filtrar Tarefas por Label de Projeto (Priority: P3)

O usuário pode filtrar as tarefas (ativas e/ou histórico) por label de projeto
para visualizar apenas as tarefas relacionadas a um contexto específico.

**Why this priority**: Melhora a organização quando há tarefas de múltiplos
projetos, mas o app funciona sem essa funcionalidade para usuários com poucas
tarefas.

**Independent Test**: Pode ser testada criando tarefas com labels diferentes
e verificando que o filtro exibe apenas as tarefas da label selecionada.

**Acceptance Scenarios**:

1. **Given** existem tarefas com labels "Trabalho" e "Pessoal", **When** o
   usuário seleciona o filtro "Trabalho", **Then** apenas as tarefas com
   label "Trabalho" são exibidas.
2. **Given** um filtro de label está ativo, **When** o usuário limpa o
   filtro, **Then** todas as tarefas são exibidas novamente.
3. **Given** nenhuma tarefa possui a label selecionada, **When** o usuário
   aplica o filtro, **Then** uma mensagem informativa é exibida indicando
   que não há tarefas para essa label.

---

### Edge Cases

- O que acontece quando o usuário tenta criar uma tarefa sem título?
  → **Impedido**: FR-010 exibe mensagem de erro; tarefa não é criada.
- Como o sistema trata datas de término no passado ao criar uma nova tarefa?
  → **Permitido**: a tarefa é criada normalmente e aparece na lista ativa
  imediatamente com o badge de "atrasada" — sem aviso prévio ou bloqueio.
- O que acontece quando o histórico está vazio e o usuário acessa a seção?
  → Mensagem de estado vazio: "Nenhuma tarefa concluída ainda."
- O que acontece quando a label de projeto contém caracteres especiais?
  → Aceitos normalmente (e.g., "Front-end", "Design & UX"); renderizados
  como texto simples (sem interpretação de HTML).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE permitir ao usuário criar tarefas com título
  (obrigatório), data de término estimada (obrigatória) e label de projeto
  (obrigatória).
- **FR-002**: O sistema DEVE exibir todas as tarefas ativas em uma lista
  principal ordenada por data de término (mais próxima primeiro).
- **FR-003**: O sistema DEVE permitir ao usuário marcar uma tarefa como
  concluída.
- **FR-004**: O sistema DEVE mover tarefas concluídas para um histórico
  separado, registrando a data e hora de conclusão.
- **FR-005**: O sistema DEVE exibir o histórico de tarefas concluídas com
  título, label de projeto, data de término original e data de conclusão.
- **FR-006**: O sistema DEVE destacar visualmente tarefas com data de
  término no passado (tarefas atrasadas).
- **FR-007**: O sistema DEVE permitir ao usuário editar qualquer campo de
  uma tarefa ativa por meio de edição inline: ao clicar em "Editar", o item
  da tarefa se transforma em formulário editável na mesma posição da lista;
  ao salvar, o item retorna ao modo de exibição normal com os dados atualizados.
- **FR-008**: O sistema DEVE permitir ao usuário excluir uma tarefa ativa
  (com confirmação explícita). Tarefas no histórico de concluídas não podem
  ser excluídas — o histórico é permanente e read-only.
- **FR-009**: O sistema DEVE permitir ao usuário filtrar tarefas por label
  de projeto tanto na lista ativa quanto no histórico.
- **FR-010**: O sistema DEVE impedir a criação de tarefas sem título,
  exibindo mensagem de erro clara e acionável.
- **FR-011**: O sistema DEVE persistir todas as tarefas entre sessões
  (dados não devem ser perdidos ao fechar e reabrir o app).

### Key Entities

- **Tarefa**: título (texto), descrição (texto, opcional), data de término
  estimada (data), label de projeto (texto), status (ativa/concluída), data
  de criação, data de conclusão (quando aplicável).
- **Label de Projeto**: texto livre associado a uma tarefa; exatamente uma
  label por tarefa (não requer cadastro prévio; não suporta múltiplas labels).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O usuário consegue criar uma nova tarefa completa (título,
  data e label) em menos de 30 segundos.
- **SC-002**: O histórico de tarefas concluídas é acessível em no máximo
  1 clique a partir da lista principal.
- **SC-003**: O filtro por label retorna resultados visíveis em menos de
  1 segundo após a seleção.
- **SC-004**: Todas as operações de tarefa (criar, editar, concluir,
  excluir) são refletidas na interface em menos de 2 segundos.
- **SC-005**: O design é utilizável em telas de dispositivos móveis e
  desktops sem perda de funcionalidade.
- **SC-006**: 90% dos usuários conseguem completar a criação de sua
  primeira tarefa sem instrução externa.

## Clarifications

### Session 2026-06-25

- Q: Como o sistema trata datas de término no passado ao criar uma nova tarefa? → A: Permite a criação sem aviso; a tarefa aparece na lista ativa com o badge de "atrasada" imediatamente.
- Q: Qual padrão de UI para edição de tarefa? → A: Edição inline — o item da tarefa se transforma em formulário editável na mesma posição da lista, sem modal ou navegação.
- Q: Uma tarefa pode ter múltiplas labels de projeto? → A: Não — exatamente uma label por tarefa.
- Q: O usuário pode remover tarefas do histórico de concluídas? → A: Não — o histórico é read-only; tarefas concluídas não podem ser excluídas.

## Assumptions

- Aplicativo de usuário único — autenticação não é necessária para v1.
- Os dados são persistidos localmente (sem necessidade de sincronização
  entre dispositivos na v1).
- Labels de projeto são texto livre — não há necessidade de gerenciar uma
  lista de projetos separada.
- O app deve ser responsivo e funcionar bem em navegadores modernos de
  desktop e mobile.
- A descrição "design simples e limpo" implica interface minimalista, com
  tipografia clara, espaçamento generoso e paleta de cores neutra.
- Não há necessidade de sub-tarefas ou tarefas recorrentes na v1.
