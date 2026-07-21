import { PAPER2_CHECKLIST, PAPER2_SCENARIO, PAPER2_SECTIONS } from '../data/paper2.js';
import { STORAGE_KEYS, loadState, saveState, removeState } from './storage.js';
import { clearNode, createBadge, createElement, createProgressBar, createSourceChips, showToast } from './ui.js';

export function getPaper2Completion() {
  const state = loadState(STORAGE_KEYS.paper2Checklist, {});
  const completed = PAPER2_CHECKLIST.filter((item) => state[item.id]).length;
  return { completed, total: PAPER2_CHECKLIST.length, percentage: PAPER2_CHECKLIST.length ? Math.round((completed / PAPER2_CHECKLIST.length) * 100) : 0 };
}

export function renderPaper2Guide(container) {
  clearNode(container);
  container.append(createElement('div', { className: 'page-heading', children: [
    createElement('div', { children: [
      createElement('p', { className: 'eyebrow', text: 'Paper 2 practical' }),
      createElement('h1', { text: PAPER2_SCENARIO.title }),
      createElement('p', { text: PAPER2_SCENARIO.disclaimer })
    ] })
  ] }));
  const scenario = createElement('section', { className: 'card scenario-card' });
  scenario.append(createBadge('Scenario facts', 'course-specific'));
  const facts = createElement('ul', { className: 'study-list' });
  PAPER2_SCENARIO.facts.forEach((fact) => facts.append(createElement('li', { text: fact })));
  scenario.append(facts);
  container.append(scenario);

  for (const section of PAPER2_SECTIONS) {
    const details = createElement('details', { className: 'card paper2-section', attrs: { open: section.number === 1 ? '' : null } });
    details.append(createElement('summary', { children: [
      createElement('span', { className: 'section-number', text: section.number }),
      createElement('span', { children: [createElement('strong', { text: section.title }), createElement('small', { text: section.summary })] })
    ] }));
    const body = createElement('div', { className: 'paper2-section__body' });
    body.append(
      bulletPanel('Required deliverables', section.deliverables),
      orderedPanel('Recommended workflow', section.steps),
      bulletPanel('What to photograph', section.photos),
      bulletPanel('What to write in the Case Work Note', section.caseNotes),
      createElement('div', { className: 'folder-example', children: [createElement('strong', { text: 'Suggested folder structure: ' }), document.createTextNode(section.folderSuggestion)] }),
      bulletPanel('Common mark-loss mistakes', section.mistakes, 'warning'),
      createSourceChips(section.sourceRefs)
    );
    if (section.id === 'preservation') {
      body.append(createElement('div', { className: 'technical-note', children: [
        createElement('strong', { text: 'Course / scenario instruction: ' }), document.createTextNode('Use SHA-1 for this candidate-shared practical scenario.'),
        createElement('br'),
        createElement('strong', { text: 'Technical note: ' }), document.createTextNode('For modern new systems, stronger SHA-2/SHA-3 algorithms are generally preferred. In the practical, follow the stated task and record exactly what was used.')
      ] }));
    }
    details.append(body);
    container.append(details);
  }
  container.append(createElement('div', { className: 'button-row', children: [
    createElement('a', { className: 'button', text: 'Open Paper 2 checklist', attrs: { href: '#/checklist' } })
  ] }));
}

export function renderPaper2Checklist(container) {
  clearNode(container);
  const state = loadState(STORAGE_KEYS.paper2Checklist, {});
  const heading = createElement('div', { className: 'page-heading' });
  heading.append(createElement('div', { children: [
    createElement('p', { className: 'eyebrow', text: 'Persistent practical checklist' }),
    createElement('h1', { text: 'Paper 2 Completion Checklist' }),
    createElement('p', { text: 'Use this while rehearsing the six practical sections. Completion is stored only in this browser.' })
  ] }));
  container.append(heading);
  const progressCard = createElement('section', { className: 'card checklist-progress' });
  container.append(progressCard);

  const groups = createElement('div', { className: 'checklist-groups' });
  for (const section of PAPER2_SECTIONS) {
    const card = createElement('section', { className: 'card checklist-card' });
    card.append(createElement('h2', { text: `${section.number}. ${section.title}` }));
    PAPER2_CHECKLIST.filter((item) => item.section === section.id).forEach((item) => {
      const label = createElement('label', { className: 'check-item' });
      const input = createElement('input', { attrs: { type: 'checkbox' } });
      input.checked = Boolean(state[item.id]);
      input.addEventListener('change', () => {
        state[item.id] = input.checked;
        saveState(STORAGE_KEYS.paper2Checklist, state);
        updateProgress();
      });
      label.append(input, createElement('span', { text: item.label }));
      card.append(label);
    });
    groups.append(card);
  }
  container.append(groups);

  const reset = createElement('button', { className: 'button button--danger', text: 'Reset checklist', attrs: { type: 'button' }, on: { click: () => {
    if (!confirm('Reset all Paper 2 checklist items?')) return;
    removeState(STORAGE_KEYS.paper2Checklist);
    showToast('Paper 2 checklist reset.', 'warning');
    renderPaper2Checklist(container);
  } } });
  container.append(createElement('div', { className: 'button-row', children: [reset] }));

  function updateProgress() {
    clearNode(progressCard);
    const completed = PAPER2_CHECKLIST.filter((item) => state[item.id]).length;
    const percentage = Math.round((completed / PAPER2_CHECKLIST.length) * 100);
    progressCard.append(createElement('h2', { text: `${completed} of ${PAPER2_CHECKLIST.length} complete` }), createProgressBar(percentage, 'Paper 2 checklist completion'), createElement('p', { text: `${percentage}% completed` }));
  }
  updateProgress();
}

function bulletPanel(title, items, type = '') {
  const panel = createElement('section', { className: `sub-panel ${type ? `sub-panel--${type}` : ''}` });
  panel.append(createElement('h3', { text: title }));
  const list = createElement('ul');
  items.forEach((item) => list.append(createElement('li', { text: item })));
  panel.append(list);
  return panel;
}

function orderedPanel(title, items) {
  const panel = createElement('section', { className: 'sub-panel' });
  panel.append(createElement('h3', { text: title }));
  const list = createElement('ol');
  items.forEach((item) => list.append(createElement('li', { text: item })));
  panel.append(list);
  return panel;
}
