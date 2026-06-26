import { createTask, validateTask, completeTask } from './models/task.js';
import { StorageService } from './services/storage.js';
import { createTaskForm } from './components/task-form.js';
import { createTaskList } from './components/task-list.js';
import { createTaskHistory } from './components/task-history.js';
import { createFilterBar } from './components/filter-bar.js';

const state = {
  tasks: [],
  activeLabel: null,
};

function getActiveTasks() {
  return state.tasks
    .filter(t => t.status === 'active')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

function getCompletedTasks() {
  return state.tasks
    .filter(t => t.status === 'completed')
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
}

function getDistinctLabels() {
  return [...new Set(state.tasks.map(t => t.projectLabel))].sort();
}

function save() {
  StorageService.saveTasks(state.tasks);
}

function render() {
  const filterMount   = document.getElementById('filter-mount');
  const listMount     = document.getElementById('list-mount');
  const historyMount  = document.getElementById('history-mount');

  const labels = getDistinctLabels();

  filterMount.textContent = '';
  if (labels.length > 0) {
    filterMount.appendChild(createFilterBar({
      labels,
      activeLabel: state.activeLabel,
      onFilter: handleFilter,
    }));
  }

  listMount.textContent = '';
  listMount.appendChild(createTaskList({
    tasks: getActiveTasks(),
    onComplete: handleComplete,
    onEdit: handleEdit,
    onDelete: handleDelete,
    activeLabel: state.activeLabel,
  }));

  historyMount.textContent = '';
  historyMount.appendChild(createTaskHistory({
    tasks: getCompletedTasks(),
    activeLabel: state.activeLabel,
  }));
}

function handleCreate(data) {
  const task = createTask(data);
  state.tasks.push(task);
  save();
  render();
}

function handleEdit(taskId, data) {
  const validation = validateTask(data);
  if (!validation.valid) return;
  const idx = state.tasks.findIndex(t => t.id === taskId);
  if (idx === -1) return;
  state.tasks[idx] = {
    ...state.tasks[idx],
    title: data.title.trim(),
    description: (data.description ?? '').trim(),
    dueDate: data.dueDate,
    projectLabel: data.projectLabel.trim(),
  };
  save();
  render();
}

function handleComplete(taskId) {
  const idx = state.tasks.findIndex(t => t.id === taskId);
  if (idx === -1) return;
  state.tasks[idx] = completeTask(state.tasks[idx]);
  save();
  render();
}

function handleDelete(taskId) {
  state.tasks = state.tasks.filter(t => t.id !== taskId);
  save();
  render();
}

function handleFilter(label) {
  state.activeLabel = label;
  render();
}

function init() {
  state.tasks = StorageService.loadTasks();

  if (!StorageService.available) {
    const warning = document.getElementById('storage-warning');
    if (warning) {
      warning.textContent =
        'Armazenamento local indisponível — dados não serão salvos entre sessões.';
      warning.hidden = false;
    }
  }

  const formMount = document.getElementById('form-mount');
  formMount.appendChild(createTaskForm({ onSubmit: handleCreate }));

  render();
}

document.addEventListener('DOMContentLoaded', init);
