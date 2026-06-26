# Data Model: TODO-LIST App

**Feature**: 001-todo-list-app
**Date**: 2026-06-25

---

## Entity: Task

The central entity of the application. All fields except `description` are
required.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | string (UUID v4) | Yes | Generated via `crypto.randomUUID()`; immutable |
| `title` | string | Yes | Non-empty after trim; max 200 chars |
| `description` | string | No | Optional; max 1000 chars; defaults to `""` |
| `dueDate` | string (ISO date) | Yes | Format: `YYYY-MM-DD` |
| `projectLabel` | string | Yes | Non-empty after trim; max 50 chars; exactly one per task |
| `status` | enum | Yes | `"active"` \| `"completed"` |
| `createdAt` | string (ISO datetime) | Yes | Set at creation; immutable |
| `completedAt` | string (ISO datetime) \| null | No | Set when status → `"completed"`; null otherwise |

### Validation Rules

- `title`: MUST NOT be empty after `trim()`. MUST be ≤200 chars.
- `dueDate`: MUST match `YYYY-MM-DD` and be a valid calendar date.
  Past dates are **allowed** (task is created as overdue immediately).
- `projectLabel`: MUST NOT be empty after `trim()`. MUST be ≤50 chars.
  Special characters (hyphens, ampersands, accents) are allowed; rendered
  as plain text only (no HTML interpretation).
- `status`: MUST be `"active"` or `"completed"`. No other values.
- `completedAt`: MUST be set (non-null ISO datetime) if and only if
  `status === "completed"`.

### State Transitions

```
[creation] ──► active ──► completed
```

- **active → completed**: user clicks "Concluir". Sets `completedAt` to
  `new Date().toISOString()`. Irreversible in v1.
- **Deletion**: only from `active` status, with explicit user confirmation.
  Completed tasks in history cannot be deleted (history is read-only).
- No `active → active` edit required for status; only data fields (title,
  description, dueDate, projectLabel) are editable via inline form.

---

## Overdue Logic (derived, not stored)

A task is considered **overdue** when:
- `status === "active"` AND
- `dueDate < today` (comparing ISO date strings, e.g. `"2026-06-24" < "2026-06-25"`)

This is computed at render time, not stored. Tasks created with a past due
date appear as overdue immediately upon creation.

---

## Entity: Project Label (derived, not stored independently)

Labels are free text strings stored on each Task. There is no label registry.
Distinct labels are derived at runtime.

| Derived | Source | Notes |
|---------|--------|-------|
| `labels[]` | `task.projectLabel` (all tasks) | `[...new Set(tasks.map(t => t.projectLabel))].sort()` |

**Rationale**: No separate entity avoids label CRUD complexity (Constitution
Principle V). One label per task confirmed in clarification session.

---

## Storage Schema (localStorage)

**Key**: `"todolist_tasks"`
**Value**: JSON array of Task objects.

```json
[
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "title": "Revisar relatório",
    "description": "",
    "dueDate": "2026-07-01",
    "projectLabel": "Trabalho",
    "status": "active",
    "createdAt": "2026-06-25T10:00:00.000Z",
    "completedAt": null
  },
  {
    "id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    "title": "Comprar mantimentos",
    "description": "Leite, ovos, pão",
    "dueDate": "2026-06-26",
    "projectLabel": "Pessoal",
    "status": "completed",
    "createdAt": "2026-06-24T08:30:00.000Z",
    "completedAt": "2026-06-25T09:00:00.000Z"
  }
]
```

**Read pattern**: Load full array on `app.js` init. Keep in-memory array as
source of truth. Write full array back to localStorage after every mutation
(create, edit, complete, delete).

**Error handling**: If `localStorage` is blocked or throws `QuotaExceededError`,
the app continues in-memory only and displays a persistent warning banner.
Rendered using `textContent` (never `innerHTML`) to prevent XSS.

---

## Derived Views (computed at render time)

| View | Filter | Sort |
|------|--------|------|
| Active Tasks | `status === "active"` | `dueDate` ascending (soonest first) |
| Completed History | `status === "completed"` | `completedAt` descending (newest first) |
| Overdue subset | `status === "active"` AND `dueDate < today` | Same as Active |
| Label-filtered | Apply `projectLabel === selectedLabel` on top of any view | Unchanged |
| Distinct Labels | Collect from all tasks (active + completed) | Alphabetical |
