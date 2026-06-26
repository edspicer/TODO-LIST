export function createFilterBar({ labels, activeLabel, onFilter }) {
  const nav = document.createElement('nav');
  nav.className = 'filter-bar';
  nav.setAttribute('aria-label', 'Filtrar por projeto');

  if (labels.length === 0) return nav;

  const lbl = document.createElement('span');
  lbl.className = 'filter-label';
  lbl.textContent = 'Filtrar:';
  nav.appendChild(lbl);

  const allBtn = makeFilterBtn('Todos', activeLabel === null, () => onFilter(null));
  nav.appendChild(allBtn);

  labels.forEach(label => {
    nav.appendChild(makeFilterBtn(label, label === activeLabel, () => onFilter(label)));
  });

  return nav;
}

function makeFilterBtn(text, isActive, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'filter-btn';
  btn.textContent = text;
  btn.setAttribute('aria-pressed', String(isActive));
  btn.addEventListener('click', onClick);
  return btn;
}
