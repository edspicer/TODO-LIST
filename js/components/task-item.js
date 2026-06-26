import { createTaskForm } from './task-form.js';

export function createTaskItem({ task, onComplete, onEdit, onDelete }) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (isOverdue(task)) li.classList.add('task-item--overdue');

  renderView();
  return li;

  function renderView() {
    li.classList.remove('task-item--editing');
    li.textContent = '';

    // Header: title
    const header = document.createElement('div');
    header.className = 'task-item-header';

    const titleEl = document.createElement('span');
    titleEl.className = 'task-title';
    titleEl.textContent = task.title;
    header.appendChild(titleEl);
    li.appendChild(header);

    // Description
    if (task.description) {
      const desc = document.createElement('p');
      desc.className = 'task-description';
      desc.textContent = task.description;
      li.appendChild(desc);
    }

    // Meta: label + date + overdue badge
    const meta = document.createElement('div');
    meta.className = 'task-meta';

    const badge = document.createElement('span');
    badge.className = 'task-label-badge';
    badge.textContent = task.projectLabel;
    meta.appendChild(badge);

    const dateEl = document.createElement('span');
    dateEl.className = 'task-date';
    dateEl.textContent = 'Vence: ' + formatDate(task.dueDate);
    meta.appendChild(dateEl);

    if (isOverdue(task)) {
      const overdueEl = document.createElement('span');
      overdueEl.className = 'task-overdue-badge';
      overdueEl.textContent = '⚠ Atrasada';
      meta.appendChild(overdueEl);
    }

    li.appendChild(meta);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const completeBtn = makeBtn('Concluir', 'btn btn-success btn-sm', 'Concluir tarefa: ' + task.title);
    completeBtn.addEventListener('click', () => showConfirm(
      actions,
      'Concluir esta tarefa?',
      () => onComplete(task.id),
      () => renderActions(actions),
    ));

    const editBtn = makeBtn('Editar', 'btn btn-secondary btn-sm', 'Editar tarefa: ' + task.title);
    editBtn.addEventListener('click', renderEdit);

    const deleteBtn = makeBtn('Excluir', 'btn btn-danger btn-sm', 'Excluir tarefa: ' + task.title);
    deleteBtn.addEventListener('click', () => showConfirm(
      actions,
      'Excluir esta tarefa?',
      () => onDelete(task.id),
      () => renderActions(actions),
    ));

    renderActions(actions, completeBtn, editBtn, deleteBtn);
    li.appendChild(actions);
  }

  function renderEdit() {
    li.classList.add('task-item--editing');
    li.textContent = '';

    const form = createTaskForm({
      initialValues: task,
      onSubmit: (data) => onEdit(task.id, data),
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn btn-secondary btn-sm';
    cancelBtn.textContent = 'Cancelar';
    cancelBtn.setAttribute('aria-label', 'Cancelar edição');
    cancelBtn.addEventListener('click', renderView);

    const formActions = form.querySelector('.form-actions');
    if (formActions) formActions.prepend(cancelBtn);

    li.appendChild(form);
  }

  function renderActions(container, ...btns) {
    container.textContent = '';
    btns.forEach(b => container.appendChild(b));
  }

  function showConfirm(container, message, onConfirm, onCancel) {
    container.textContent = '';

    const wrap = document.createElement('div');
    wrap.className = 'task-confirm';

    const msg = document.createElement('span');
    msg.textContent = message;
    wrap.appendChild(msg);

    const yes = makeBtn('Sim', 'btn btn-primary btn-sm', 'Confirmar: ' + message);
    yes.addEventListener('click', onConfirm);

    const no = makeBtn('Não', 'btn btn-secondary btn-sm', 'Cancelar: ' + message);
    no.addEventListener('click', onCancel);

    wrap.append(yes, no);
    container.appendChild(wrap);
  }
}

function makeBtn(text, className, ariaLabel) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = className;
  btn.textContent = text;
  btn.setAttribute('aria-label', ariaLabel);
  return btn;
}

function isOverdue(task) {
  return task.status === 'active' && task.dueDate < today();
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}
