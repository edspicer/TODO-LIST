import { validateTask } from '../models/task.js';

export function createTaskForm({ onSubmit, initialValues = null }) {
  const isEdit = initialValues !== null;
  const form = document.createElement('form');
  form.className = 'task-form';
  form.noValidate = true;

  // Title
  const titleGroup = makeGroup('title', 'Título', 'text', isEdit ? initialValues.title : '', true);

  // Due date + label row
  const dateGroup = makeGroup('dueDate', 'Data de término', 'date', isEdit ? initialValues.dueDate : '', true);
  const labelGroup = makeGroup('projectLabel', 'Label do projeto', 'text', isEdit ? initialValues.projectLabel : '', true);
  const row = document.createElement('div');
  row.className = 'form-row';
  row.append(dateGroup.wrapper, labelGroup.wrapper);

  // Description (optional)
  const descGroup = makeGroup('description', 'Descrição (opcional)', 'text', isEdit ? initialValues.description : '', false);

  // Error message
  const errorEl = document.createElement('p');
  errorEl.className = 'form-error';
  errorEl.setAttribute('role', 'alert');

  // Actions
  const actions = document.createElement('div');
  actions.className = 'form-actions';
  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.className = 'btn btn-primary';
  submitBtn.textContent = isEdit ? 'Salvar' : 'Adicionar tarefa';
  actions.appendChild(submitBtn);

  form.append(titleGroup.wrapper, row, descGroup.wrapper, errorEl, actions);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      title: titleGroup.input.value,
      dueDate: dateGroup.input.value,
      projectLabel: labelGroup.input.value,
      description: descGroup.input.value,
    };
    const validation = validateTask(data);
    if (!validation.valid) {
      errorEl.textContent = validation.errors.join(' ');
      titleGroup.input.classList.toggle('input-error', !data.title.trim());
      labelGroup.input.classList.toggle('input-error', !data.projectLabel.trim());
      dateGroup.input.classList.toggle('input-error', !data.dueDate);
      return;
    }
    errorEl.textContent = '';
    titleGroup.input.classList.remove('input-error');
    labelGroup.input.classList.remove('input-error');
    dateGroup.input.classList.remove('input-error');
    onSubmit(data);
    if (!isEdit) form.reset();
  });

  return form;
}

function makeGroup(id, labelText, type, value, required) {
  const wrapper = document.createElement('div');
  wrapper.className = 'form-group';

  const label = document.createElement('label');
  label.htmlFor = id;
  label.className = 'form-label';
  label.textContent = labelText;
  if (required) {
    const star = document.createElement('span');
    star.className = 'required';
    star.textContent = '*';
    star.setAttribute('aria-hidden', 'true');
    label.appendChild(star);
  }

  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  input.name = id;
  input.className = 'form-input';
  input.value = value;
  if (required) input.setAttribute('aria-required', 'true');

  wrapper.append(label, input);
  return { wrapper, input };
}
