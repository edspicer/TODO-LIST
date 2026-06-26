import { test, assert, assertEqual, assertNotEqual, summary } from './runner.js';
import { createTask, validateTask, completeTask } from '../js/models/task.js';

test('createTask returns object with all required fields', () => {
  const task = createTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: 'Work' });
  assert(task.id, 'id must exist');
  assertEqual(task.title, 'Test');
  assertEqual(task.description, '');
  assertEqual(task.dueDate, '2026-07-01');
  assertEqual(task.projectLabel, 'Work');
  assertEqual(task.status, 'active');
  assert(task.createdAt, 'createdAt must exist');
  assertEqual(task.completedAt, null);
});

test('createTask trims whitespace from title and projectLabel', () => {
  const task = createTask({ title: '  My Task  ', dueDate: '2026-07-01', projectLabel: '  Work  ' });
  assertEqual(task.title, 'My Task');
  assertEqual(task.projectLabel, 'Work');
});

test('createTask generates unique IDs', () => {
  const t1 = createTask({ title: 'Task 1', dueDate: '2026-07-01', projectLabel: 'Work' });
  const t2 = createTask({ title: 'Task 2', dueDate: '2026-07-01', projectLabel: 'Work' });
  assertNotEqual(t1.id, t2.id, 'IDs must be unique');
});

test('createTask accepts optional description', () => {
  const task = createTask({ title: 'T', dueDate: '2026-07-01', projectLabel: 'P', description: 'Desc' });
  assertEqual(task.description, 'Desc');
});

test('createTask accepts past due dates (overdue on creation)', () => {
  const task = createTask({ title: 'Late task', dueDate: '2020-01-01', projectLabel: 'Work' });
  assertEqual(task.status, 'active');
  assertEqual(task.dueDate, '2020-01-01');
});

test('validateTask accepts valid data', () => {
  const r = validateTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: 'Work' });
  assertEqual(r.valid, true);
  assertEqual(r.errors.length, 0);
});

test('validateTask rejects empty title', () => {
  const r = validateTask({ title: '', dueDate: '2026-07-01', projectLabel: 'Work' });
  assertEqual(r.valid, false);
  assert(r.errors.length > 0, 'must have errors');
});

test('validateTask rejects whitespace-only title', () => {
  const r = validateTask({ title: '   ', dueDate: '2026-07-01', projectLabel: 'Work' });
  assertEqual(r.valid, false);
});

test('validateTask rejects missing dueDate', () => {
  const r = validateTask({ title: 'Test', dueDate: '', projectLabel: 'Work' });
  assertEqual(r.valid, false);
});

test('validateTask rejects empty projectLabel', () => {
  const r = validateTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: '' });
  assertEqual(r.valid, false);
});

test('validateTask rejects whitespace-only projectLabel', () => {
  const r = validateTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: '  ' });
  assertEqual(r.valid, false);
});

test('completeTask sets status to "completed" and sets completedAt', () => {
  const task = createTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: 'Work' });
  const done = completeTask(task);
  assertEqual(done.status, 'completed');
  assert(done.completedAt !== null, 'completedAt must be set');
  assert(typeof done.completedAt === 'string', 'completedAt must be a string');
});

test('completeTask preserves all other fields', () => {
  const task = createTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: 'Work' });
  const done = completeTask(task);
  assertEqual(done.id, task.id);
  assertEqual(done.title, task.title);
  assertEqual(done.dueDate, task.dueDate);
  assertEqual(done.projectLabel, task.projectLabel);
});

test('completeTask does not mutate original task', () => {
  const task = createTask({ title: 'Test', dueDate: '2026-07-01', projectLabel: 'Work' });
  completeTask(task);
  assertEqual(task.status, 'active');
  assertEqual(task.completedAt, null);
});

summary();
