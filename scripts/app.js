import { TOPICS } from '../data/topics.js';
import { QUESTIONS } from '../data/questions.js';
import { SOURCES, STATUS_INFO, ACCURACY_POLICY, CONTENT_AUDIT_DATE } from '../data/sources.js';
import { startRouter } from './router.js';
import { STORAGE_KEYS, isStorageAvailable, loadState, saveState, removeState } from './storage.js';
import { renderNotes } from './notes.js';
import { renderPractice, renderWeakTopics, getWeakTopics, DEFAULT_PROGRESS } from './quiz.js';
import { renderExamHub, renderExamSetup } from './exam.js';
import { getPaper2Completion, renderPaper2Checklist, renderPaper2Guide } from './paper2.js';
import { clearNode, createBadge, createElement, createProgressBar, showToast } from './ui.js';

const app = document.getElementById('app');
const nav = document.getElementById('primary-nav');
const menuToggle = document.getElementById('menu-toggle');

function renderRoute(route) {
  document.querySelectorAll('[data-nav]').forEach((link) => link.classList.toggle('is-active', link.dataset.nav === route.page));
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  switch (route.page) {
    case 'notes': renderNotes(app, route.params.topicId); break;
    case 'practice': renderPractice(app, { topic: route.params.topic || '' }); break;
    case 'exam': route.params.setId ? renderExamSetup(app, route.params.setId) : renderExamHub(app); break;
    case 'weak': renderWeakTopics(app); break;
    case 'paper2': renderPaper2Guide(app); break;
    case 'checklist': renderPaper2Checklist(app); break;
    case 'sources': renderSources(app); break;
    default: renderDashboard(app);
  }
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderDashboard(container) {
  clearNode(container);
  const progress = loadState(STORAGE_KEYS.progress, DEFAULT_PROGRESS);
  const history = loadState(STORAGE_KEYS.examHistory, []);
  const attempts = progress.attempts || [];
  const correct = attempts.filter((a) => a.correct).length;
  const accuracy = attempts.length ? Math.round((correct / attempts.length) * 100) : 0;
  const best = history.length ? Math.max(...history.map((item) => item.percentage || 0)) : 0;
  const latest = history[0]?.percentage ?? 0;
  const weak = getWeakTopics(progress).slice(0, 3);
  const p2 = getPaper2Completion();

  const hero = createElement('section', { className: 'dashboard-hero' });
  hero.append(
    createElement('div', { children: [
      createElement('p', { className: 'eyebrow', text: 'Certified Digital Forensics First Responder' }),
      createElement('h1', { text: 'Prepare for both Paper 1 and Paper 2' }),
      createElement('p', { text: 'Verified notes, 140 unique MCQs split into two 70-question sets, weak-topic review and a complete practical workflow.' }),
      createElement('div', { className: 'button-row', children: [
        createElement('a', { className: 'button', text: 'Start 70-MCQ Set A', attrs: { href: '#/exam/set-a' } }),
        createElement('a', { className: 'button button--secondary', text: 'Review Paper 2', attrs: { href: '#/paper2' } })
      ] })
    ] }),
    createElement('div', { className: 'hero-callout', children: [
      createBadge('Core exam mindset', 'verified'),
      createElement('strong', { text: 'Document first.' }),
      createElement('span', { text: 'Minimise changes.' }),
      createElement('span', { text: 'Preserve integrity.' }),
      createElement('span', { text: 'Maintain chain of custody.' })
    ] })
  );
  container.append(hero);

  const stats = createElement('section', { className: 'stats-grid', attrs: { 'aria-label': 'Study progress' } });
  [
    ['Topics studied', `${new Set(progress.studiedTopics || []).size} / 9`, 'notes'],
    ['Questions attempted', attempts.length, 'practice'],
    ['Practice accuracy', `${accuracy}%`, 'practice'],
    ['Best 70-MCQ score', `${best}%`, 'exam'],
    ['Latest mock score', `${latest}%`, 'exam'],
    ['Paper 2 checklist', `${p2.percentage}%`, 'checklist']
  ].forEach(([label, value, target]) => {
    const card = createElement('a', { className: 'stat-card', attrs: { href: `#/${target}` } });
    card.append(createElement('span', { text: label }), createElement('strong', { text: value }));
    stats.append(card);
  });
  container.append(stats);

  const columns = createElement('div', { className: 'dashboard-columns' });
  const roadmap = createElement('section', { className: 'card' });
  roadmap.append(createElement('h2', { text: 'Recommended revision order' }));
  const steps = createElement('ol', { className: 'roadmap' });
  [
    ['Read Topic 3 and Topic 5 first', 'Core terminology and the DFFR SOP repeat across many questions.'],
    ['Complete Practice Set A', 'Use the explanations and technical-warning panels.'],
    ['Review weak topics', 'Repeat topics below 70% accuracy after at least three attempts.'],
    ['Complete Practice Set B', 'Use it as a second full certification rehearsal.'],
    ['Rehearse Paper 2 checklist', 'Practise photographs, notes, folder structure, SHA-1 and forms.']
  ].forEach(([title, body]) => steps.append(createElement('li', { children: [createElement('strong', { text: title }), createElement('span', { text: body })] })));
  roadmap.append(steps);

  const weakCard = createElement('section', { className: 'card' });
  weakCard.append(createElement('h2', { text: 'Current weak topics' }));
  if (!weak.length) weakCard.append(createElement('p', { text: 'No weak topics identified yet. Complete at least three questions in a topic.' }));
  else weak.forEach((item) => {
    const topic = TOPICS.find((t) => t.id === item.topic);
    weakCard.append(createElement('a', { className: 'weak-row', attrs: { href: `#/practice?topic=${item.topic}` }, children: [createElement('span', { text: `Topic ${item.topic}: ${topic?.title}` }), createElement('strong', { text: `${item.accuracy}%` })] }));
  });
  weakCard.append(createElement('a', { className: 'text-link', text: 'Open weak-topic review →', attrs: { href: '#/weak' } }));
  columns.append(roadmap, weakCard);
  container.append(columns);

  const p2card = createElement('section', { className: 'card dashboard-paper2' });
  p2card.append(createElement('div', { children: [createElement('p', { className: 'eyebrow', text: 'Paper 2 practical' }), createElement('h2', { text: 'Set 03 workflow readiness' }), createElement('p', { text: `${p2.completed} of ${p2.total} checklist items completed.` })] }), createProgressBar(p2.percentage, 'Paper 2 completion'), createElement('a', { className: 'button', text: 'Continue checklist', attrs: { href: '#/checklist' } }));
  container.append(p2card);
}

function renderSources(container) {
  clearNode(container);
  container.append(createElement('div', { className: 'page-heading', children: [createElement('div', { children: [createElement('p', { className: 'eyebrow', text: 'Trust and transparency' }), createElement('h1', { text: 'Sources & Accuracy' }), createElement('p', { text: `Content audit date: ${CONTENT_AUDIT_DATE}.` })] })] }));
  const policy = createElement('section', { className: 'card' });
  policy.append(createElement('h2', { text: 'Accuracy policy' }));
  const list = createElement('ul', { className: 'study-list' });
  ACCURACY_POLICY.forEach((item) => list.append(createElement('li', { text: item })));
  policy.append(list);
  container.append(policy);

  const statuses = createElement('section', { className: 'card' });
  statuses.append(createElement('h2', { text: 'Question accuracy labels' }));
  Object.entries(STATUS_INFO).forEach(([key, info]) => statuses.append(createElement('div', { className: 'status-row', children: [createBadge(info.label, key), createElement('p', { text: info.description })] })));
  container.append(statuses);

  const sourceCard = createElement('section', { className: 'card' });
  sourceCard.append(createElement('h2', { text: 'Materials used' }));
  SOURCES.forEach((source) => sourceCard.append(createElement('div', { className: 'source-row', children: [createElement('strong', { text: source.title }), createElement('span', { text: source.type })] })));
  container.append(sourceCard);

  const resetCard = createElement('section', { className: 'card danger-zone' });
  resetCard.append(createElement('h2', { text: 'Reset local study progress' }), createElement('p', { text: 'This clears attempts, bookmarks, exam history, text settings and the Paper 2 checklist from this browser only.' }), createElement('button', { className: 'button button--danger', text: 'Reset all local progress', attrs: { type: 'button' }, on: { click: () => {
    if (!confirm('Reset all CDFFR progress stored in this browser?')) return;
    Object.values(STORAGE_KEYS).forEach((key) => removeState(key));
    showToast('Local progress reset.', 'warning');
    location.hash = '#/dashboard';
  } } }));
  container.append(resetCard);
}

function setupHeader() {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  const settings = loadState(STORAGE_KEYS.settings, { textSize: 'normal' });
  applyTextSize(settings.textSize);
  document.getElementById('text-smaller').addEventListener('click', () => updateTextSize(-1));
  document.getElementById('text-reset').addEventListener('click', () => setTextSize('normal'));
  document.getElementById('text-larger').addEventListener('click', () => updateTextSize(1));
}

function updateTextSize(delta) {
  const sizes = ['small','normal','large','xlarge'];
  const current = document.documentElement.dataset.textSize || 'normal';
  const next = sizes[Math.max(0, Math.min(sizes.length - 1, sizes.indexOf(current) + delta))];
  setTextSize(next);
}

function setTextSize(size) {
  applyTextSize(size);
  saveState(STORAGE_KEYS.settings, { textSize: size });
}

function applyTextSize(size) {
  document.documentElement.dataset.textSize = ['small','normal','large','xlarge'].includes(size) ? size : 'normal';
}

setupHeader();
startRouter(renderRoute);
if (!isStorageAvailable()) showToast('Browser storage is unavailable. Progress will not persist after this session.', 'warning');
