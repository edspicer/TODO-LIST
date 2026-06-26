import { test, assert, assertEqual, summary } from './runner.js';
import { StorageService } from '../js/services/storage.js';

const KEY = 'todolist_tasks';

test('loadTasks returns empty array when key is absent', () => {
  localStorage.removeItem(KEY);
  const tasks = StorageService.loadTasks();
  assert(Array.isArray(tasks), 'must return array');
  assertEqual(tasks.length, 0);
});

test('saveTasks returns true on success', () => {
  localStorage.removeItem(KEY);
  const result = StorageService.saveTasks([{ id: '1', title: 'Test' }]);
  assertEqual(result, true);
  localStorage.removeItem(KEY);
});

test('saveTasks writes to the correct localStorage key', () => {
  localStorage.removeItem(KEY);
  StorageService.saveTasks([{ id: '42' }]);
  const raw = localStorage.getItem(KEY);
  assert(raw !== null, 'key must exist after saveTasks');
  localStorage.removeItem(KEY);
});

test('loadTasks returns saved tasks after saveTasks', () => {
  localStorage.removeItem(KEY);
  const tasks = [{ id: '1', title: 'Hello', status: 'active', completedAt: null }];
  StorageService.saveTasks(tasks);
  const loaded = StorageService.loadTasks();
  assertEqual(loaded.length, 1);
  assertEqual(loaded[0].title, 'Hello');
  localStorage.removeItem(KEY);
});

test('loadTasks returns empty array on corrupted JSON', () => {
  localStorage.setItem(KEY, '{invalid: json}}}');
  const tasks = StorageService.loadTasks();
  assertEqual(tasks.length, 0);
  localStorage.removeItem(KEY);
});

test('saveTasks persists multiple tasks', () => {
  localStorage.removeItem(KEY);
  const tasks = [
    { id: '1', title: 'One' },
    { id: '2', title: 'Two' },
    { id: '3', title: 'Three' },
  ];
  StorageService.saveTasks(tasks);
  const loaded = StorageService.loadTasks();
  assertEqual(loaded.length, 3);
  assertEqual(loaded[1].title, 'Two');
  localStorage.removeItem(KEY);
});

test('StorageService.available is a boolean', () => {
  assert(typeof StorageService.available === 'boolean', 'available must be boolean');
});

summary();
