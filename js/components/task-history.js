export function createTaskHistory({ tasks, activeLabel = null }) {
  const section = document.createElement('div');

  const filtered = activeLabel
    ? tasks.filter(t => t.projectLabel === activeLabel)
    : tasks;

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = activeLabel
      ? `Nenhuma tarefa concluída com a label "${activeLabel}".`
      : 'Nenhuma tarefa concluída ainda.';
    section.appendChild(empty);
    return section;
  }

  const ul = document.createElement('ul');
  ul.className = 'history-list';
  ul.setAttribute('aria-label', 'Histórico de tarefas concluídas');

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'history-item';

    const header = document.createElement('div');
    header.className = 'history-item-header';

    const title = document.createElement('span');
    title.className = 'history-title';
    title.textContent = task.title;
    header.appendChild(title);

    const badge = document.createElement('span');
    badge.className = 'task-label-badge';
    badge.textContent = task.projectLabel;
    header.appendChild(badge);

    const dates = document.createElement('div');
    dates.className = 'history-dates';

    dates.appendChild(makeDateItem('Vencia em', formatDate(task.dueDate)));
    dates.appendChild(makeDateItem('Concluída em', formatDateTime(task.completedAt)));

    li.append(header, dates);
    ul.appendChild(li);
  });

  section.appendChild(ul);
  return section;
}

function makeDateItem(label, value) {
  const wrap = document.createElement('div');
  wrap.className = 'history-date-item';
  const lbl = document.createElement('span');
  lbl.className = 'history-date-label';
  lbl.textContent = label;
  const val = document.createElement('span');
  val.textContent = value;
  wrap.append(lbl, val);
  return wrap;
}

function formatDate(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function formatDateTime(isoDateTime) {
  const dt = new Date(isoDateTime);
  const d = String(dt.getDate()).padStart(2, '0');
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const y = dt.getFullYear();
  const h = String(dt.getHours()).padStart(2, '0');
  const min = String(dt.getMinutes()).padStart(2, '0');
  return `${d}/${m}/${y} ${h}:${min}`;
}
