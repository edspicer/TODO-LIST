---
description: "Task list for TODO-LIST App implementation"
---

# Tasks: TODO-LIST App

**Input**: Design documents from `specs/001-todo-list-app/`

**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/ ✅ | quickstart.md ✅

**Stack**: HTML5 + CSS3 + Vanilla JavaScript (ES modules) — zero npm dependencies.

**Tests**: Test tasks are included in Phase 2 (Foundational) per the Test-First
constitution principle. Tests must be written and run (failing) before the
corresponding implementation tasks in Phase 2.

**Organization**: Tasks grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies on in-progress tasks)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- File paths are relative to the repository root

---

## Phase 1: Setup

**Purpose**: Create the project skeleton — directory structure, HTML shell,
CSS tokens, and test runner. No business logic yet.

- [x] T00 Create directory structure: `css/`, `js/models/`, `js/services/`, `js/components/`, `tests/`
- [x] T00 Create `index.html` — app shell with `<link>` to `css/tokens.css` and `css/styles.css`, and `<script type="module" src="js/app.js">`; include semantic landmark elements (`<header>`, `<main>`, `<footer>`) and mount-point `<div>` elements for each component section
- [x] T00 [P] Create `css/tokens.css` — CSS custom properties for the design system: color palette (accent indigo-600, danger red-600, overdue red-50 bg, text, muted, border, surface), spacing scale (4px base: --space-1 through --space-8), border radius, and system font stack (`--font-sans: system-ui, -apple-system, sans-serif`)
- [x] T00 [P] Create `css/styles.css` — base reset (box-sizing, margin, font), page layout (centered container, max-width 720px), and `@import url('./tokens.css')` at top; leave component-specific selectors as empty placeholders with comments
- [x] T00 [P] Create `tests/runner.js` — minimal ES module test runner (~20 lines): exports `test(name, fn)`, `assert(condition, msg)`, `assertEqual(a, b)`, `summary()`; renders results as `<p>` elements in `document.body` and `console.log`; tracks passed/failed counts
- [x] T00 [P] Create `tests/index.html` — HTML page that imports `runner.js` and will import each test file via `<script type="module">`; provides a `<div id="results">` container; add `<h1>Test Results</h1>` heading

**Checkpoint**: Open `http://localhost:8080` — blank app shell renders without errors.
Open `http://localhost:8080/tests/` — "Test Results" heading visible.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core data model and storage service. Tests written FIRST (must
fail before implementation). No user story work begins until this phase is done.

**⚠️ CRITICAL**: Constitution Principle II — tests must be written and failing
before the corresponding implementation task.

- [x] T00 Write `tests/test-task.js` — unit tests for `js/models/task.js` using `runner.js`; import and call `test()` for: `createTask()` returns object with correct fields; `createTask()` generates unique IDs; validation rejects empty title; validation rejects empty projectLabel; validation rejects missing dueDate; `completeTask()` sets status to "completed" and sets completedAt; past dueDate is accepted without error
- [x] T00 [P] Write `tests/test-storage.js` — unit tests for `js/services/storage.js`; mock `localStorage` using a plain object override on `window.localStorage`; test: `loadTasks()` returns `[]` when key is absent; `saveTasks(tasks)` writes JSON to key "todolist_tasks"; `loadTasks()` returns saved tasks after `saveTasks()`; corrupted JSON returns `[]` with console.warn
- [x] T00 Implement `js/models/task.js` — export `createTask({ title, description, dueDate, projectLabel })`: generates `id` via `crypto.randomUUID()`, sets `status: "active"`, `createdAt: new Date().toISOString()`, `completedAt: null`; export `validateTask(data)`: returns `{ valid: boolean, errors: string[] }`; export `completeTask(task)`: returns new task object with `status: "completed"` and `completedAt` set; run tests in browser — all T007 tests must pass ✅
- [x] T0 [P] Implement `js/services/storage.js` — export `StorageService` object with: `available` boolean (set during module init by testing `localStorage` access); `loadTasks()` reads and parses "todolist_tasks" key, returns `[]` on any error; `saveTasks(tasks)` serializes and writes, returns boolean success; catches `QuotaExceededError`; run tests — all T008 tests must pass ✅
- [x] T0 Create `js/app.js` skeleton — import `StorageService` and `createTask`/`validateTask`/`completeTask`; define app state object `{ tasks: [], activeLabel: null }`; define `init()` that loads tasks from `StorageService`; define `render()` stub that will mount components; call `init()` on `DOMContentLoaded`

**Checkpoint**: All T007 and T008 tests show ✅ in browser. App shell loads
without console errors. Foundation ready — user stories can begin.

---

## Phase 3: User Story 1 — Criar e Gerenciar Tarefas (Priority: P1) 🎯 MVP

**Goal**: User can create tasks with title, due date, and project label; view
the active list; edit any task inline; and delete with confirmation.

**Independent Test**: Open app, create a task, verify it appears; edit it inline,
verify changes; delete it, verify removal; create a task with a past date and
verify the overdue badge appears immediately.

- [x] T0 [P] [US1] Implement `js/components/task-form.js` — export `createTaskForm({ onSubmit, initialValues })`: renders `<form>` with labeled inputs for title (required), description (optional), dueDate (required, type="date"), projectLabel (required); validates with `validateTask()` before calling `onSubmit(data)`; shows inline error messages using `textContent`; clears form after successful submit in create mode; submit button label "Adicionar" (create) or "Salvar" (edit); all inputs have `<label for="">` associations
- [x] T0 [P] [US1] Implement `js/components/task-item.js` — export `createTaskItem({ task, onComplete, onEdit, onDelete })`: renders `<li>` with view mode showing title, formatted due date (dd/mm/yyyy), project label badge, overdue badge ("Atrasada") when `task.dueDate < today`; "Concluir" button triggers inline confirm text + confirm button → calls `onComplete(task.id)`; "Editar" button replaces `<li>` content with `createTaskForm({ onSubmit: onEdit, initialValues: task })` plus "Cancelar" button that restores view mode; "Excluir" button triggers inline confirm → calls `onDelete(task.id)`; all action buttons have `aria-label` attributes
- [x] T0 [US1] Implement `js/components/task-list.js` — export `createTaskList({ tasks, onComplete, onEdit, onDelete, activeLabel })`: renders `<section>` with `<h2>Tarefas Ativas</h2>` and `<ul>`; filters tasks by `activeLabel` when provided; renders `createTaskItem()` for each task; renders `<p class="empty-state">Nenhuma tarefa ativa.</p>` when filtered list is empty
- [x] T0 [US1] Add US1 component styles to `css/styles.css` — form layout (vertical stack, gap), input styles (border, padding, border-radius using tokens), button variants (primary accent, secondary muted, danger red), task item `<li>` layout (flex row, space-between), project label badge (inline-block, accent bg, white text, border-radius), overdue badge (--color-danger text, --color-overdue-bg background), inline-edit state (full-width form inside `<li>`), empty state paragraph (muted color, center-aligned)
- [x] T0 [US1] Wire US1 in `js/app.js` — import `createTaskForm`, `createTaskList`; mount `createTaskForm({ onSubmit: handleCreate })` into form mount point; implement `handleCreate(data)`: calls `createTask(data)`, pushes to `state.tasks`, calls `StorageService.saveTasks()`, calls `render()`; implement `handleEdit(id, data)`: updates task in state, saves, renders; implement `handleDelete(id)`: removes from state, saves, renders; implement `handleComplete(id)`: calls `completeTask()`, updates state, saves, renders; update `render()` to mount `createTaskList()` with current state

**Checkpoint**: US1 fully functional and independently testable. Create, edit
inline, delete with confirm, and overdue badge all work. Data persists on reload.

---

## Phase 4: User Story 2 — Concluir Tarefas e Visualizar Histórico (Priority: P2)

**Goal**: User marks a task complete and views a read-only history of completed
tasks sorted by most-recently-completed first.

**Independent Test**: Complete a task, verify it disappears from active list,
open history, verify it appears with title, label, due date, and completion
timestamp in the correct order.

- [x] T0 [US2] Implement `js/components/task-history.js` — export `createTaskHistory({ tasks, activeLabel })`: renders `<section>` with `<h2>Histórico</h2>`; filters completed tasks by `activeLabel`; renders `<ul>` of read-only rows showing title, label badge, formatted due date, formatted completion date and time; renders `<p class="empty-state">Nenhuma tarefa concluída ainda.</p>` when empty; no edit/delete actions (read-only)
- [x] T0 [US2] Add history section mount point to `index.html` — add `<div id="history-mount">` below the task list mount point; `<h2>` heading is rendered by the component itself
- [x] T0 [US2] Wire US2 in `js/app.js` — import `createTaskHistory`; update `render()` to mount `createTaskHistory({ tasks: completedTasks, activeLabel: state.activeLabel })` where `completedTasks` is tasks filtered by `status === "completed"` sorted by `completedAt` descending; confirm `handleComplete` (wired in T016) correctly transitions task and triggers re-render showing updated history
- [x] T0 [US2] Add history styles to `css/styles.css` — history section layout (margin-top spacing, section border or background tint), history row layout (flex, muted secondary text for dates), completion timestamp style (smaller font, muted color), history section heading style

**Checkpoint**: US1 + US2 both independently functional. Completing a task
moves it from active list to history with timestamp. History is read-only.

---

## Phase 5: User Story 3 — Filtrar Tarefas por Label de Projeto (Priority: P3)

**Goal**: User filters active tasks and history by project label using a nav
bar; can clear the filter to see all tasks again.

**Independent Test**: Create tasks with "Trabalho" and "Pessoal" labels, click
"Trabalho" filter, verify only "Trabalho" tasks shown in both active list and
history; click "Todos", verify all tasks shown.

- [x] T0 [US3] Implement `js/components/filter-bar.js` — export `createFilterBar({ labels, activeLabel, onFilter })`: renders `<nav aria-label="Filtrar por projeto">`; renders "Todos" button (calls `onFilter(null)`, `aria-pressed="true"` when `activeLabel` is null); renders one button per label (calls `onFilter(label)`, `aria-pressed="true"` when label matches `activeLabel`); renders nothing (or placeholder) when `labels` is empty
- [x] T0 [US3] Add filter bar mount point to `index.html` — add `<div id="filter-mount">` above the task list mount point
- [x] T0 [US3] Wire US3 in `js/app.js` — import `createFilterBar`; compute `labels` as distinct projectLabel values from all tasks (active + completed), sorted alphabetically; implement `handleFilter(label)`: sets `state.activeLabel = label`, calls `render()`; update `render()` to mount `createFilterBar({ labels, activeLabel: state.activeLabel, onFilter: handleFilter })`; confirm `activeLabel` is passed through to `createTaskList` and `createTaskHistory` (wired in T016, T019)
- [x] T0 [US3] Add filter bar styles to `css/styles.css` — nav flex layout with gap, filter button base styles (border, padding, border-radius), active filter button style (`aria-pressed="true"` selector: accent background, white text), hover state for inactive buttons

**Checkpoint**: All 3 user stories independently functional. Filter applies
to both active list and history simultaneously.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, resilience, responsive design, and final validation.

- [x] T0 [P] Accessibility audit and fixes — keyboard-navigate entire app (Tab, Enter, Space); verify every interactive element is reachable; verify focus rings are visible (add `outline` styles if removed by reset); check `aria-label` on all icon-only or abbreviated buttons; verify color contrast meets WCAG 2.1 AA in DevTools Accessibility panel; fix any issues found in `js/components/*.js` and `css/styles.css`
- [x] T0 [P] Add localStorage unavailable warning in `js/app.js` and `css/styles.css` — check `StorageService.available` in `init()`; if false, render a `<div role="alert" class="storage-warning">` banner with message "Armazenamento local indisponível — dados não serão salvos entre sessões."; style banner with yellow background, dark text, full-width at top of page
- [x] T0 Add responsive styles to `css/styles.css` — add `@media (max-width: 640px)` block: reduce container padding, stack form fields vertically, make buttons full-width on mobile, reduce font sizes where needed; verify in Chrome DevTools mobile viewport (375px width)
- [x] T0 Run all quickstart.md validation scenarios manually — execute scenarios 1.1 through 3.3, performance test (1,000 tasks via console), persistence test (close and reopen), accessibility spot-check; document any failures as issues to fix before declaring done
- [x] T0 Performance verification — inject 1,000 tasks via browser console script from quickstart.md; reload page; verify interactive in <2s; confirm no UI blocking while scrolling; if sluggish, profile in DevTools Performance tab and optimize `render()` to avoid full DOM re-creation when only data changes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 completion.
  ⚠️ T007/T008 (tests) must be written and failing BEFORE T009/T010 (implementation).
- **User Stories (Phase 3+)**: All depend on Phase 2 completion.
  - Stories can then proceed sequentially in priority order (P1 → P2 → P3).
- **Polish (Phase 6)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2. No dependency on US2 or US3.
- **US2 (P2)**: Depends on Phase 2 + US1 complete (shares app.js state; T019 depends on T016 handlers).
- **US3 (P3)**: Depends on Phase 2 + US1 complete (T023 extends app.js render; T019 needed for history filter).

### Within Each User Story

- T012 and T013 are parallel (different component files).
- T014 depends on T013 (uses `createTaskItem` internally).
- T015 (CSS) depends on T012–T014 (needs to know component HTML structure and class names).
- T016 (app.js wiring) depends on T012–T014.

### Parallel Opportunities per Story

**Phase 2 (Foundational)**:
```
T007 (test-task.js)        T008 (test-storage.js)
       ↓                          ↓
T009 (task.js impl)        T010 (storage.js impl)
            ↓             ↓
           T011 (app.js skeleton)
```

**Phase 3 (US1)**:
```
T012 (task-form.js)    T013 (task-item.js)
           ↓          ↓
          T014 (task-list.js)
                ↓
           T015 (CSS styles)
                ↓
           T016 (app.js US1 wiring)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Run quickstart.md US1 scenarios manually
5. Open in browser — create, edit, delete, overdue badge, persistence all work

### Incremental Delivery

1. Phase 1 + 2 → Foundation ready, tests green
2. Phase 3 (US1) → MVP: task CRUD + overdue
3. Phase 4 (US2) → Add: completion + history
4. Phase 5 (US3) → Add: label filtering
5. Phase 6 → Polish: a11y, responsive, resilience

---

## Notes

- `[P]` marks tasks that touch different files — safe to work on in parallel.
- `[US1/2/3]` maps each task to its user story for traceability.
- All rendering uses `textContent` or `createElement` — never `innerHTML` — to prevent XSS.
- `crypto.randomUUID()` is browser-native; no UUID library needed.
- Start HTTP server before opening the app or tests (`python -m http.server 8080`).
- Each user story is independently testable via quickstart.md scenarios.
