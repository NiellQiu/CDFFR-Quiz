import { EXAM_SETS } from '../data/exam-sets.js';
import { QUESTIONS } from '../data/questions.js';
import { TOPICS } from '../data/topics.js';
import { STORAGE_KEYS, loadState, saveState } from './storage.js';
import { scoreAnswers } from './quiz.js';
import { clearNode, createBadge, createElement, createProgressBar, createSourceChips, showToast } from './ui.js';

export function createExamSession(set, questions, options = {}) {
  const questionMap = new Map(questions.map((q) => [q.id, q]));
  const seed = Number(options.seed) || Date.now();
  const random = seededRandom(seed);
  const validIds = shuffleCopy(set.questionIds.filter((id) => questionMap.has(id)), random);
  const optionOrders = {};
  validIds.forEach((id) => {
    const question = questionMap.get(id);
    optionOrders[id] = shuffleCopy(question.options.map((_, index) => index), random);
  });
  return {
    id: `${set.id}-${Date.now()}`,
    setId: set.id,
    title: set.title,
    questionIds: validIds,
    optionOrders,
    answers: {},
    flagged: [],
    currentIndex: 0,
    startedAt: new Date().toISOString(),
    durationMinutes: Number(options.durationMinutes) || 0,
    submittedAt: null
  };
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleCopy(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function submitExam(session, questions) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const selectedQuestions = session.questionIds.map((id) => byId.get(id)).filter(Boolean);
  const score = scoreAnswers(selectedQuestions, session.answers);
  return { ...score, setId: session.setId, title: session.title, startedAt: session.startedAt, submittedAt: new Date().toISOString(), answers: { ...session.answers }, questionIds: [...session.questionIds] };
}

let activeTimer = null;

function saveResult(result) {
  const history = loadState(STORAGE_KEYS.examHistory, []);
  history.unshift(result);
  saveState(STORAGE_KEYS.examHistory, history.slice(0, 20));
}

export function renderExamHub(container) {
  clearNode(container);
  container.append(createElement('div', { className: 'page-heading', children: [createElement('div', { children: [createElement('p', { className: 'eyebrow', text: 'Paper 1 simulator' }), createElement('h1', { text: 'Two 70-MCQ Practice Sets' }), createElement('p', { text: 'Each fixed set contains 70 unique course-grounded questions. These are unofficial practice sets, not a confirmed official paper.' })] })] }));
  const grid = createElement('div', { className: 'card-grid exam-set-grid' });
  EXAM_SETS.forEach((set) => {
    const card = createElement('article', { className: 'card exam-set-card' });
    card.append(createBadge('70 MCQs', 'verified'), createElement('h2', { text: set.title }), createElement('p', { text: set.description }), createElement('p', { className: 'small-print', text: set.disclaimer }), createElement('a', { className: 'button', text: 'Open set', attrs: { href: `#/exam/${set.id}` } }));
    grid.append(card);
  });
  container.append(grid);
}

export function renderExamSetup(container, setId) {
  clearNode(container);
  const set = EXAM_SETS.find((entry) => entry.id === setId) || EXAM_SETS[0];
  const wrap = createElement('section', { className: 'card setup-card' });
  wrap.append(createElement('p', { className: 'eyebrow', text: '70-question mock exam' }), createElement('h1', { text: set.title }), createElement('p', { text: set.description }), createElement('div', { className: 'notice notice--warning', text: set.disclaimer }));
  const field = createElement('label', { className: 'field' });
  field.append(createElement('span', { text: 'Optional practice timer' }));
  const select = createElement('select', { attrs: { 'aria-label': 'Practice timer' } });
  [['0','No timer'],['60','60 minutes'],['70','70 minutes'],['90','90 minutes']].forEach(([value,text]) => select.append(createElement('option', { text, attrs: { value } })));
  field.append(select);
  const start = createElement('button', { className: 'button button--large', text: 'Start 70-question set', attrs: { type: 'button' }, on: { click: () => {
    const session = createExamSession(set, QUESTIONS, { durationMinutes: Number(select.value) });
    renderExamSession(container, session);
  } } });
  wrap.append(field, start);
  container.append(wrap);
}

export function renderExamSession(container, session) {
  if (activeTimer) clearInterval(activeTimer);
  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
  let remaining = session.durationMinutes ? session.durationMinutes * 60 : 0;

  function render() {
    clearNode(container);
    const question = byId.get(session.questionIds[session.currentIndex]);
    const header = createElement('div', { className: 'exam-header' });
    const title = createElement('div', { children: [createElement('p', { className: 'eyebrow', text: session.title }), createElement('h1', { text: `Question ${session.currentIndex + 1} of ${session.questionIds.length}` })] });
    const timer = createElement('div', { className: 'timer', attrs: { id: 'exam-timer', 'aria-live': 'polite' }, text: session.durationMinutes ? formatTime(remaining) : 'Untimed' });
    header.append(title, timer);
    container.append(header, createProgressBar(((session.currentIndex + 1) / session.questionIds.length) * 100, 'Exam progress'));

    const layout = createElement('div', { className: 'exam-layout' });
    const card = createElement('section', { className: 'card question-card' });
    card.append(createBadge(`Topic ${question.topic}`, 'verified'), createElement('h2', { className: 'question-prompt', text: question.prompt }));
    const options = createElement('div', { className: 'answer-list' });
    const optionOrder = session.optionOrders?.[question.id] || question.options.map((_, index) => index);
    optionOrder.forEach((originalIndex, displayIndex) => {
      const option = question.options[originalIndex];
      const label = createElement('label', { className: `answer-option ${Number(session.answers[question.id]) === originalIndex ? 'is-selected' : ''}` });
      const radio = createElement('input', { attrs: { type: 'radio', name: `answer-${question.id}`, value: originalIndex } });
      radio.checked = Number(session.answers[question.id]) === originalIndex;
      radio.addEventListener('change', () => { session.answers[question.id] = originalIndex; render(); });
      label.append(radio, createElement('span', { className: 'answer-option__letter', text: String.fromCharCode(65 + displayIndex) }), createElement('span', { text: option }));
      options.append(label);
    });
    card.append(options);
    const controls = createElement('div', { className: 'question-nav' });
    const flagged = session.flagged.includes(question.id);
    controls.append(
      createElement('button', { className: 'button button--secondary', text: 'Previous', attrs: { type: 'button', disabled: session.currentIndex === 0 ? '' : null }, on: { click: () => { if (session.currentIndex > 0) { session.currentIndex -= 1; render(); } } } }),
      createElement('button', { className: `button button--secondary ${flagged ? 'is-active' : ''}`, text: flagged ? 'Flagged for review' : 'Flag for review', attrs: { type: 'button' }, on: { click: () => { session.flagged = flagged ? session.flagged.filter((id) => id !== question.id) : [...session.flagged, question.id]; render(); } } }),
      createElement('button', { className: 'button', text: session.currentIndex === session.questionIds.length - 1 ? 'Review answers' : 'Next', attrs: { type: 'button' }, on: { click: () => { if (session.currentIndex < session.questionIds.length - 1) { session.currentIndex += 1; render(); } else { renderReview(); } } } })
    );
    card.append(controls);

    const palette = createElement('aside', { className: 'card question-palette', attrs: { 'aria-label': 'Question navigation' } });
    palette.append(createElement('h2', { text: 'Questions' }));
    const paletteGrid = createElement('div', { className: 'palette-grid' });
    session.questionIds.forEach((id, i) => {
      const classes = ['palette-button'];
      if (Object.prototype.hasOwnProperty.call(session.answers, id)) classes.push('is-answered');
      if (session.flagged.includes(id)) classes.push('is-flagged');
      if (i === session.currentIndex) classes.push('is-current');
      paletteGrid.append(createElement('button', { className: classes.join(' '), text: i + 1, attrs: { type: 'button', 'aria-label': `Go to question ${i + 1}` }, on: { click: () => { session.currentIndex = i; render(); } } }));
    });
    palette.append(paletteGrid, createElement('button', { className: 'button button--danger', text: 'Submit exam', attrs: { type: 'button' }, on: { click: () => submitWithConfirm() } }));
    layout.append(card, palette);
    container.append(layout);
  }

  function renderReview() {
    clearNode(container);
    const answered = Object.keys(session.answers).length;
    const flagged = session.flagged.length;
    const card = createElement('section', { className: 'card setup-card' });
    card.append(createElement('h1', { text: 'Review before submission' }), createElement('p', { text: `${answered} of ${session.questionIds.length} questions answered. ${flagged} flagged for review.` }), createProgressBar((answered / session.questionIds.length) * 100, 'Answered questions'));
    const actions = createElement('div', { className: 'button-row' });
    actions.append(createElement('button', { className: 'button button--secondary', text: 'Return to questions', on: { click: render } }), createElement('button', { className: 'button button--danger', text: 'Submit exam', on: { click: submitWithConfirm } }));
    card.append(actions);
    container.append(card);
  }

  function submitWithConfirm(force = false) {
    const unanswered = session.questionIds.length - Object.keys(session.answers).length;
    if (!force && unanswered > 0 && !confirm(`${unanswered} questions are unanswered. Submit anyway?`)) return;
    if (activeTimer) clearInterval(activeTimer);
    const result = submitExam(session, QUESTIONS);
    saveResult(result);
    renderExamResults(container, result);
  }

  if (session.durationMinutes) {
    activeTimer = setInterval(() => {
      remaining -= 1;
      const timer = document.getElementById('exam-timer');
      if (timer) timer.textContent = formatTime(remaining);
      if (remaining <= 0) {
        clearInterval(activeTimer);
        showToast('Time expired. The practice exam has been submitted.', 'warning');
        submitWithConfirm(true);
      }
    }, 1000);
  }
  render();
}

export function renderExamResults(container, result) {
  clearNode(container);
  const card = createElement('section', { className: 'card result-hero' });
  card.append(createElement('p', { className: 'eyebrow', text: result.title }), createElement('h1', { text: `${result.correct} / ${result.total}` }), createElement('p', { className: 'result-percent', text: `${result.percentage}%` }), createElement('p', { text: `${result.incorrect} incorrect and ${result.unanswered} unanswered.` }), createProgressBar(result.percentage, 'Exam score'));
  container.append(card);

  const breakdown = createElement('section', { className: 'card' });
  breakdown.append(createElement('h2', { text: 'Performance by topic' }));
  const table = createElement('div', { className: 'topic-results' });
  Object.entries(result.byTopic).forEach(([topicId, stat]) => {
    const topic = TOPICS.find((entry) => entry.id === Number(topicId));
    const accuracy = stat.total ? Math.round((stat.correct / stat.total) * 100) : 0;
    table.append(createElement('div', { className: 'topic-result-row', children: [createElement('span', { text: `Topic ${topicId}: ${topic?.title || ''}` }), createElement('strong', { text: `${stat.correct}/${stat.total} (${accuracy}%)` })] }));
  });
  breakdown.append(table);
  container.append(breakdown);

  const review = createElement('section', { className: 'card' });
  review.append(createElement('h2', { text: 'Answer review' }));
  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
  result.details.forEach((detail, i) => {
    const q = byId.get(detail.questionId);
    const item = createElement('details', { className: `review-item ${detail.correct ? 'review-item--correct' : 'review-item--incorrect'}` });
    item.append(createElement('summary', { text: `${i + 1}. ${q.prompt}` }));
    const body = createElement('div', { className: 'review-body' });
    body.append(createElement('p', { children: [createElement('strong', { text: 'Your answer: ' }), document.createTextNode(detail.unanswered ? 'Unanswered' : q.options[detail.selected])] }), createElement('p', { children: [createElement('strong', { text: 'Course / Expected Answer: ' }), document.createTextNode(q.courseAnswer)] }), createElement('p', { text: q.explanation }));
    if (q.technicalNote) body.append(createElement('div', { className: 'technical-note', children: [createElement('strong', { text: 'Technical accuracy note: ' }), document.createTextNode(q.technicalNote)] }));
    body.append(createSourceChips(q.sourceRefs));
    item.append(body);
    review.append(item);
  });
  container.append(review, createElement('div', { className: 'button-row', children: [createElement('a', { className: 'button button--secondary', text: 'Choose another set', attrs: { href: '#/exam' } }), createElement('a', { className: 'button', text: 'Practise weak topics', attrs: { href: '#/weak' } })] }));
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60).toString().padStart(2, '0');
  const secs = (safe % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
}
