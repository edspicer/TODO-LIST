# Contract: UI Components

**Date**: 2026-06-25
**Module system**: Native ES modules (`export`/`import`).
**Dependencies**: None — pure DOM API only.

All components are vanilla JS modules that export a single factory function.
Each function returns a DOM element ready to be mounted by `app.js`. Components
communicate upward via callback parameters; they do not import each other.

---

## TaskForm

**Module**: `js/components/task-form.js`

### `createTaskForm({ onSubmit, initialValues? })`

Renders the task creation form (or pre-filled edit form in inline-edit mode).

**Parameters**:
- `onSubmit(data)` — called with `{ title, description, dueDate, projectLabel }` on valid submit.
- `initialValues?` — optional Task to pre-fill fields (used when TaskItem switches to edit mode).

**Returns**: `HTMLFormElement`

**Behavior**:
- Validates `title` and `projectLabel` non-empty before calling `onSubmit`.
- Shows inline error messages using `textContent` (never `innerHTML`).
- Clears all fields after successful submit in create mode.
- Submit label: "Adicionar" (create) or "Salvar" (edit, when `initialValues` present).
- All inputs have associated `<label>` elements.

---

## TaskList

**Module**: `js/components/task-list.js`

### `createTaskList({ tasks, onComplete, onEdit, onDelete, activeLabel? })`

Renders the active tasks section.

**Parameters**:
- `tasks` — `Task[]`: pre-sorted active tasks (sorted by `dueDate` ascending).
- `onComplete(id)` — called when user confirms task completion.
- `onEdit(task)` — called when user clicks "Editar"; triggers inline edit mode in TaskItem.
- `onDelete(id)` — called when user confirms task deletion.
- `activeLabel?` — filter label string or `null` for all.

**Returns**: `HTMLElement` (`<section>`)

**Behavior**:
- Renders `<p>Nenhuma tarefa ativa.</p>` when `tasks` is empty (or all filtered out).
- Filters displayed tasks by `activeLabel` client-side.
- Renders one `TaskItem` per task.

---

## TaskItem

**Module**: `js/components/task-item.js`

### `createTaskItem({ task, onComplete, onEdit, onDelete })`

Renders a single task row with two modes: **view mode** and **inline edit mode**.

**Parameters**: same callbacks as TaskList, scoped to this task.

**Returns**: `HTMLLIElement`

**View mode behavior**:
- Shows: title, formatted due date (`dd/mm/yyyy`), project label badge.
- Overdue badge visible when `task.dueDate < today` (red background badge + text "Atrasada").
- "Concluir" button → calls `onComplete(task.id)` after inline confirm ("Concluir esta tarefa?").
- "Editar" button → switches item to **inline edit mode** (no navigation, no modal).
- "Excluir" button → shows inline confirm ("Excluir esta tarefa?") then calls `onDelete(task.id)`.
- All buttons have `aria-label` attributes.

**Inline edit mode behavior** (activated by "Editar"):
- The `<li>` content is replaced with a `TaskForm` pre-filled with `task` data.
- Saving calls `onEdit(updatedData)` and reverts the `<li>` to view mode.
- Cancelling reverts to view mode without changes.

---

## TaskHistory

**Module**: `js/components/task-history.js`

### `createTaskHistory({ tasks, activeLabel? })`

Renders the completed tasks history section (read-only).

**Parameters**:
- `tasks` — `Task[]`: completed tasks, pre-sorted by `completedAt` descending.
- `activeLabel?` — filter label or `null`.

**Returns**: `HTMLElement` (`<section>`)

**Behavior**:
- Renders `<p>Nenhuma tarefa concluída ainda.</p>` when empty.
- For each task: title, project label badge, due date, completion date.
- No delete/edit actions — history is read-only.
- Filters by `activeLabel` client-side.

---

## FilterBar

**Module**: `js/components/filter-bar.js`

### `createFilterBar({ labels, activeLabel, onFilter })`

Renders project label filter buttons.

**Parameters**:
- `labels` — `string[]`: distinct labels, alphabetically sorted.
- `activeLabel` — `string | null`: currently active filter.
- `onFilter(label | null)` — called when user selects or clears a filter.

**Returns**: `HTMLElement` (`<nav aria-label="Filtrar por projeto">`)

**Behavior**:
- Always includes a "Todos" button (calls `onFilter(null)`).
- One button per label.
- Active button has `aria-pressed="true"`.
- Hidden (display:none or renders placeholder) when `labels` is empty.
