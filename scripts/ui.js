export function createElement(tag, options = {}) {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.text !== undefined) element.textContent = String(options.text);
  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      if (value !== undefined && value !== null) element.setAttribute(key, String(value));
    }
  }
  if (options.children) {
    for (const child of options.children) element.append(child);
  }
  if (options.on) {
    for (const [event, handler] of Object.entries(options.on)) element.addEventListener(event, handler);
  }
  return element;
}

export function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

export function createBadge(label, status = 'verified') {
  return createElement('span', {
    className: `badge badge--${status}`,
    text: label
  });
}

export function createSourceChips(refs = []) {
  const wrap = createElement('div', { className: 'source-chips' });
  refs.forEach((ref) => wrap.append(createElement('span', { className: 'source-chip', text: ref })));
  return wrap;
}

export function showToast(message, type = 'info') {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = createElement('div', { className: `toast toast--${type}`, text: message, attrs: { role: 'status' } });
  region.append(toast);
  setTimeout(() => toast.remove(), 2800);
}

export function createProgressBar(value, label) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  const outer = createElement('div', { className: 'progress', attrs: { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': safe, 'aria-label': label } });
  outer.append(createElement('div', { className: 'progress__fill', attrs: { style: `width:${safe}%` } }));
  return outer;
}

export function createEmptyState(title, body, actionLabel, action) {
  const card = createElement('section', { className: 'card empty-state' });
  card.append(createElement('h2', { text: title }), createElement('p', { text: body }));
  if (actionLabel && action) card.append(createElement('button', { className: 'button', text: actionLabel, on: { click: action } }));
  return card;
}
