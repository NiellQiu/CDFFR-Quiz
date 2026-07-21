import { QUESTIONS } from '../data/questions.js';
import { TOPICS } from '../data/topics.js';
import { STORAGE_KEYS, loadState, saveState } from './storage.js';
import { clearNode, createBadge, createElement, createEmptyState, createSourceChips, showToast } from './ui.js';

export const DEFAULT_PROGRESS = Object.freeze({ attempts: [], manualWeak: [], studiedTopics: [] });

export function scoreAnswers(questions, answers = {}) {
  const byTopic = {};
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  const details = [];
  for (const question of questions) {
    const selected = Object.prototype.hasOwnProperty.call(answers, question.id) ? answers[question.id] : null;
    const topic = question.topic;
    byTopic[topic] ||= { total: 0, attempted: 0, correct: 0, incorrect: 0, unanswered: 0 };
    byTopic[topic].total += 1;
    if (selected === null || selected === undefined || selected === '') {
      unanswered += 1;
      byTopic[topic].unanswered += 1;
      details.push({ questionId: question.id, selected: null, correct: false, unanswered: true });
    } else if (Number(selected) === question.correctOption) {
      correct += 1;
      byTopic[topic].attempted += 1;
      byTopic[topic].correct += 1;
      details.push({ questionId: question.id, selected: Number(selected), correct: true, unanswered: false });
    } else {
      incorrect += 1;
      byTopic[topic].attempted += 1;
      byTopic[topic].incorrect += 1;
      details.push({ questionId: question.id, selected: Number(selected), correct: false, unanswered: false });
    }
  }
  return { total: questions.length, correct, incorrect, unanswered, percentage: questions.length ? Math.round((correct / questions.length) * 100) : 0, byTopic, details };
}

export function getWeakTopics(progress = DEFAULT_PROGRESS) {
  const stats = new Map();
  for (const attempt of progress.attempts || []) {
    const stat = stats.get(attempt.topic) || { topic: attempt.topic, attempted: 0, correct: 0 };
    stat.attempted += 1;
    if (attempt.correct) stat.correct += 1;
    stats.set(attempt.topic, stat);
  }
  const manual = new Set(progress.manualWeak || []);
  return [...stats.values()]
    .map((stat) => ({ ...stat, accuracy: stat.attempted ? Math.round((stat.correct / stat.attempted) * 100) : 0 }))
    .filter((stat) => manual.has(stat.topic) || (stat.attempted >= 3 && stat.accuracy < 70))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted);
}


export function toggleBookmark(bookmarks = [], questionId) {
  const unique = [...new Set(bookmarks)];
  return unique.includes(questionId) ? unique.filter((id) => id !== questionId) : [...unique, questionId];
}

export function buildPracticePool(filters = {}) {
  return QUESTIONS.filter((question) => {
    if (filters.topic && Number(filters.topic) !== question.topic) return false;
    if (filters.difficulty && filters.difficulty !== question.difficulty) return false;
    if (filters.status && filters.status !== question.accuracyStatus) return false;
    if (filters.sourceType && filters.sourceType !== question.sourceType) return false;
    if (filters.ids && !filters.ids.includes(question.id)) return false;
    return true;
  });
}

export function recordAttempt(question, selectedOption) {
  const progress = loadState(STORAGE_KEYS.progress, DEFAULT_PROGRESS);
  const correct = Number(selectedOption) === question.correctOption;
  progress.attempts.push({ questionId: question.id, topic: question.topic, selectedOption: Number(selectedOption), correct, timestamp: new Date().toISOString() });
  saveState(STORAGE_KEYS.progress, progress);
  return correct;
}

function optionButton(question, index, onSelect, disabled = false) {
  return createElement('button', {
    className: 'answer-option',
    attrs: { type: 'button', disabled: disabled ? '' : null },
    children: [
      createElement('span', { className: 'answer-option__letter', text: String.fromCharCode(65 + index) }),
      createElement('span', { text: question.options[index] })
    ],
    on: { click: () => onSelect(index) }
  });
}

export function renderPractice(container, initialFilters = {}) {
  clearNode(container);
  const title = createElement('div', { className: 'page-heading' });
  title.append(createElement('div', { children: [createElement('p', { className: 'eyebrow', text: 'Paper 1' }), createElement('h1', { text: 'Practice Questions' }), createElement('p', { text: 'Filter the verified question bank and receive immediate explanations.' })] }));
  container.append(title);

  const filters = { topic: initialFilters.topic || '', difficulty: '', status: '', sourceType: '' };
  const form = createElement('section', { className: 'card filter-grid' });
  const makeSelect = (label, key, options) => {
    const wrap = createElement('label', { className: 'field' });
    wrap.append(createElement('span', { text: label }));
    const select = createElement('select', { attrs: { 'aria-label': label } });
    select.append(createElement('option', { text: 'All', attrs: { value: '' } }));
    options.forEach(([value, text]) => select.append(createElement('option', { text, attrs: { value } })));
    select.value = filters[key];
    select.addEventListener('change', () => { filters[key] = select.value; startSession(); });
    wrap.append(select);
    return wrap;
  };
  form.append(
    makeSelect('Topic', 'topic', TOPICS.map((topic) => [topic.id, `Topic ${topic.id}: ${topic.title}`])),
    makeSelect('Difficulty', 'difficulty', [['easy','Easy'],['medium','Medium'],['hard','Hard']]),
    makeSelect('Accuracy status', 'status', [['verified','Verified'],['course-specific','Course-specific'],['ambiguous','Ambiguous'],['malformed','Malformed'],['technical-warning','Technical warning']]),
    makeSelect('Source', 'sourceType', [['candidate-shared','Candidate-shared'],['generated','Newly generated']])
  );
  container.append(form);

  const stage = createElement('div', { className: 'quiz-stage' });
  container.append(stage);
  let pool = [];
  let index = 0;
  let answered = false;
  let bookmarks = loadState(STORAGE_KEYS.bookmarks, []);

  function startSession() {
    pool = buildPracticePool(filters);
    index = 0;
    answered = false;
    renderQuestion();
  }

  function renderQuestion() {
    clearNode(stage);
    if (!pool.length) {
      stage.append(createEmptyState('No questions match these filters', 'Choose a different topic, difficulty, status or source.', 'Clear filters', () => {
        Object.keys(filters).forEach((key) => filters[key] = '');
        [...form.querySelectorAll('select')].forEach((select) => select.value = '');
        startSession();
      }));
      return;
    }
    const question = pool[index];
    answered = false;
    const card = createElement('section', { className: 'card question-card' });
    const meta = createElement('div', { className: 'question-meta' });
    meta.append(createBadge(`Topic ${question.topic}`, 'verified'), createBadge(question.difficulty, 'course-specific'), createBadge(question.accuracyStatus.replaceAll('-', ' '), question.accuracyStatus));
    const bookmarked = bookmarks.includes(question.id);
    meta.append(createElement('button', { className: `bookmark-button ${bookmarked ? 'is-bookmarked' : ''}`, text: bookmarked ? '★ Bookmarked' : '☆ Bookmark', attrs: { type: 'button', 'aria-pressed': String(bookmarked) }, on: { click: () => { bookmarks = toggleBookmark(bookmarks, question.id); saveState(STORAGE_KEYS.bookmarks, bookmarks); renderQuestion(); } } }));
    card.append(meta, createElement('p', { className: 'question-count', text: `Question ${index + 1} of ${pool.length}` }), createElement('h2', { className: 'question-prompt', text: question.prompt }));
    const options = createElement('div', { className: 'answer-list' });
    const feedback = createElement('div', { className: 'feedback-panel', attrs: { hidden: '' } });

    const choose = (selected) => {
      if (answered) return;
      answered = true;
      const correct = recordAttempt(question, selected);
      [...options.children].forEach((button, i) => {
        button.disabled = true;
        if (i === question.correctOption) button.classList.add('is-correct');
        if (i === selected && !correct) button.classList.add('is-incorrect');
      });
      feedback.hidden = false;
      feedback.classList.add(correct ? 'feedback-panel--correct' : 'feedback-panel--incorrect');
      feedback.append(
        createElement('h3', { text: correct ? 'Correct' : 'Review this answer' }),
        createElement('p', { children: [createElement('strong', { text: 'Course / Expected Answer: ' }), document.createTextNode(question.courseAnswer)] }),
        createElement('p', { text: question.explanation })
      );
      if (question.technicalNote) feedback.append(createElement('div', { className: 'technical-note', children: [createElement('strong', { text: 'Technical accuracy note: ' }), document.createTextNode(question.technicalNote)] }));
      feedback.append(createSourceChips(question.sourceRefs));
    };
    question.options.forEach((_, i) => options.append(optionButton(question, i, choose)));
    card.append(options, feedback);

    const nav = createElement('div', { className: 'question-nav' });
    nav.append(
      createElement('button', { className: 'button button--secondary', text: 'Previous', attrs: { type: 'button', disabled: index === 0 ? '' : null }, on: { click: () => { if (index > 0) { index -= 1; renderQuestion(); } } } }),
      createElement('button', { className: 'button', text: index === pool.length - 1 ? 'Restart' : 'Next', attrs: { type: 'button' }, on: { click: () => { index = index === pool.length - 1 ? 0 : index + 1; renderQuestion(); } } })
    );
    card.append(nav);
    stage.append(card);
  }
  startSession();
}

export function renderWeakTopics(container) {
  clearNode(container);
  const progress = loadState(STORAGE_KEYS.progress, DEFAULT_PROGRESS);
  const weak = getWeakTopics(progress);
  container.append(createElement('div', { className: 'page-heading', children: [createElement('div', { children: [createElement('p', { className: 'eyebrow', text: 'Adaptive revision' }), createElement('h1', { text: 'Weak Topics' }), createElement('p', { text: 'Topics enter this list after at least three attempts and less than 70% accuracy.' })] })] }));
  if (!weak.length) {
    container.append(createEmptyState('No weak topics yet', 'Complete more practice questions. Topics with enough attempts and low accuracy will appear here.', 'Start practice', () => { location.hash = '#/practice'; }));
    return;
  }
  const grid = createElement('div', { className: 'card-grid' });
  for (const item of weak) {
    const topic = TOPICS.find((entry) => entry.id === item.topic);
    const card = createElement('article', { className: 'card' });
    card.append(createBadge(`${item.accuracy}% accuracy`, item.accuracy < 50 ? 'technical-warning' : 'course-specific'), createElement('h2', { text: `Topic ${item.topic}: ${topic?.title || ''}` }), createElement('p', { text: `${item.correct} correct from ${item.attempted} attempts.` }), createElement('a', { className: 'button', text: 'Practise this topic', attrs: { href: `#/practice?topic=${item.topic}` } }));
    grid.append(card);
  }
  container.append(grid);
}
