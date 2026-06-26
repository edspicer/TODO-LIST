# Quickstart & Validation Guide: TODO-LIST App

**Feature**: 001-todo-list-app
**Date**: 2026-06-25
**Dependencies**: NONE — HTML + CSS + JS only.

---

## Prerequisites

- Any modern browser (Chrome 105+, Firefox 103+, Safari 15.4+, Edge 105+).
- An HTTP server to serve files (ES modules require an HTTP origin, not `file://`).

---

## Starting the App

**Option A — Python (pre-installed on most systems)**:
```bash
cd <project-root>
python -m http.server 8080
```
Open: `http://localhost:8080`

**Option B — Node.js (no install needed if Node is present)**:
```bash
cd <project-root>
npx serve .
```
Open the URL shown in the terminal.

**Option C — VS Code Live Server extension**: Right-click `index.html` →
"Open with Live Server".

---

## Running Tests

1. Start the HTTP server (see above).
2. Open: `http://localhost:8080/tests/`
3. The test runner loads all test files and displays results in the browser.
4. **Expected**: All lines begin with ✅. Any ❌ indicates a failing test.
5. Check the browser console for the full output including summary line.

---

## Manual Validation Scenarios

### US1 — Criar e Gerenciar Tarefas (P1)

**Scenario 1.1 — Create a task**
1. Fill: Title = "Revisar relatório", Due Date = next week, Label = "Trabalho".
2. Click "Adicionar".
3. **Expected**: Task appears in the active list with all fields shown.

**Scenario 1.2 — Overdue task (past due date)**
1. Create a task with yesterday's date as the due date.
2. **Expected**: Task appears in the active list immediately with a red "Atrasada" badge.

**Scenario 1.3 — Inline edit**
1. Click "Editar" on any active task.
2. **Expected**: The task row transforms into an editable form (inline, no modal).
3. Change the title; click "Salvar".
4. **Expected**: Row returns to view mode with the updated title.

**Scenario 1.4 — Delete with confirm**
1. Click "Excluir" on any active task.
2. **Expected**: An inline confirmation appears ("Excluir esta tarefa?").
3. Confirm.
4. **Expected**: Task is removed from the list.

**Scenario 1.5 — Validation: empty title**
1. Submit the create form with an empty title.
2. **Expected**: Inline error message shown; no task created.

---

### US2 — Concluir Tarefas e Histórico (P2)

**Scenario 2.1 — Complete a task**
1. Click "Concluir" on an active task; confirm.
2. **Expected**: Task disappears from the active list.

**Scenario 2.2 — View history**
1. Navigate to the history section.
2. **Expected**: Completed task is listed with title, label, due date, and
   completion timestamp.

**Scenario 2.3 — History ordering**
1. Complete 3 tasks a few seconds apart.
2. **Expected**: Most recently completed task appears first in the history.

**Scenario 2.4 — History is read-only**
1. Open the history section.
2. **Expected**: No "Excluir" or "Editar" buttons on history items.

---

### US3 — Filtrar por Label (P3)

**Scenario 3.1 — Filter active tasks**
1. Create tasks with labels "Trabalho" and "Pessoal".
2. Click the "Trabalho" filter button in FilterBar.
3. **Expected**: Only "Trabalho" tasks shown; "Pessoal" tasks hidden.

**Scenario 3.2 — Clear filter**
1. With filter active, click "Todos".
2. **Expected**: All tasks are shown again.

**Scenario 3.3 — Empty filter result**
1. Apply a filter for a label with no tasks.
2. **Expected**: Empty state message shown.

---

## Performance Validation

Open browser DevTools → Console and run:

```javascript
// Inject 1,000 tasks directly into localStorage for load testing
const tasks = Array.from({ length: 1000 }, (_, i) => ({
  id: crypto.randomUUID(),
  title: `Tarefa de teste ${i + 1}`,
  description: '',
  dueDate: '2026-12-31',
  projectLabel: i % 2 === 0 ? 'Trabalho' : 'Pessoal',
  status: 'active',
  createdAt: new Date().toISOString(),
  completedAt: null
}));
localStorage.setItem('todolist_tasks', JSON.stringify(tasks));
location.reload();
```

**Expected**: Page becomes fully interactive in under 2 seconds; no freezing
or jank while scrolling through the list.

---

## Persistence Validation

1. Create 3 tasks.
2. Close the browser tab.
3. Reopen `http://localhost:8080`.
4. **Expected**: All 3 tasks are present (loaded from localStorage).

---

## Accessibility Spot-Check

1. Tab through the entire page using only the keyboard.
2. **Expected**: Every interactive element is reachable and activatable.
3. Use browser DevTools → Accessibility panel or a11y extension to check
   color contrast.
4. **Expected**: All text passes WCAG 2.1 AA contrast ratio (4.5:1 normal,
   3:1 large text).
