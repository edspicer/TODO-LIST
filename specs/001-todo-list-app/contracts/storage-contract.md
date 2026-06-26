# Contract: StorageService

**Module**: `js/services/storage.js`
**Date**: 2026-06-25
**Dependencies**: None — browser `localStorage` only.

---

## Purpose

Encapsulates all read/write access to `localStorage`. No other module touches
`localStorage` directly — all persistence goes through this service.

---

## Interface

### `loadTasks()`

Reads and deserializes all tasks from localStorage.

**Returns**: `Task[]` — array of Task objects (empty array if none or on error).

**Behavior**:
- Returns `[]` if key `"todolist_tasks"` does not exist.
- Returns `[]` if JSON parsing fails (corrupted data); logs a `console.warn`.
- Returns `[]` if `localStorage` is unavailable; sets `StorageService.available = false`.

---

### `saveTasks(tasks)`

Serializes and writes the full task array to localStorage.

**Parameters**:
- `tasks` — `Task[]`: complete current array (full overwrite each time).

**Returns**: `boolean` — `true` on success, `false` on failure (unavailable or quota exceeded).

**Behavior**:
- Serializes to JSON, writes to `"todolist_tasks"`.
- Catches `QuotaExceededError` silently; returns `false`.

---

### `available`

**Type**: `boolean`

`true` if localStorage is accessible; `false` if blocked (private browsing,
permissions, etc.). Set once at module load time.

---

## localStorage Key

| Key | Value type | Description |
|-----|-----------|-------------|
| `"todolist_tasks"` | JSON string | Array of serialized Task objects |

Full JSON schema in [data-model.md](../data-model.md).
