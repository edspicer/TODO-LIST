export function createTask({ title, description = '', dueDate, projectLabel }) {
  const validation = validateTask({ title, description, dueDate, projectLabel });
  if (!validation.valid) throw new Error(validation.errors.join(' '));
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    dueDate,
    projectLabel: projectLabel.trim(),
    status: 'active',
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
}

export function validateTask({ title, description = '', dueDate, projectLabel }) {
  const errors = [];
  if (!title || !title.trim()) errors.push('O título é obrigatório.');
  if (title && title.trim().length > 200) errors.push('O título deve ter no máximo 200 caracteres.');
  if (!dueDate) errors.push('A data de término é obrigatória.');
  if (!projectLabel || !projectLabel.trim()) errors.push('A label de projeto é obrigatória.');
  if (projectLabel && projectLabel.trim().length > 50) errors.push('A label deve ter no máximo 50 caracteres.');
  return { valid: errors.length === 0, errors };
}

export function completeTask(task) {
  return { ...task, status: 'completed', completedAt: new Date().toISOString() };
}
