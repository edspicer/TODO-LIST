import { createTaskItem } from './task-item.js';

export function createTaskList({ tasks, onComplete, onEdit, onDelete, activeLabel = null }) {
  const section = document.createElement('div');

  const filtered = activeLabel
    ? tasks.filter(t => t.projectLabel === activeLabel)
    : tasks;

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = activeLabel
      ? `Nenhuma tarefa ativa com a label "${activeLabel}".`
      : 'Nenhuma tarefa ativa.';
    section.appendChild(empty);
    return section;
  }

  const ul = document.createElement('ul');
  ul.className = 'task-list';
  ul.setAttribute('aria-label', 'Lista de tarefas ativas');

  filtered.forEach(task => {
    ul.appendChild(createTaskItem({ task, onComplete, onEdit, onDelete }));
  });

  section.appendChild(ul);
  return section;
}
