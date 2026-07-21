import { TOPICS } from '../data/topics.js';
import { STORAGE_KEYS, loadState, saveState } from './storage.js';
import { clearNode, createBadge, createElement, createSourceChips } from './ui.js';

export function renderNotes(container, topicId = null) {
  clearNode(container);
  if (topicId) {
    const topic = TOPICS.find((entry) => entry.id === Number(topicId));
    if (topic) return renderTopic(container, topic);
  }
  container.append(createElement('div', { className: 'page-heading', children: [
    createElement('div', { children: [
      createElement('p', { className: 'eyebrow', text: 'Paper 1 revision' }),
      createElement('h1', { text: 'Verified Topic Notes' }),
      createElement('p', { text: 'Nine condensed topic guides audited against the uploaded CDFFR course slides and lecturer briefing.' })
    ] })
  ] }));
  const grid = createElement('div', { className: 'card-grid topic-grid' });
  for (const topic of TOPICS) {
    const card = createElement('article', { className: 'card topic-card' });
    card.append(
      createBadge(`Topic ${topic.id}`, 'verified'),
      createElement('h2', { text: topic.title }),
      createElement('p', { text: topic.summary }),
      createElement('div', { className: 'tag-row', children: topic.examPatterns.slice(0, 3).map((item) => createElement('span', { className: 'mini-tag', text: item })) }),
      createElement('a', { className: 'button', text: 'Open notes', attrs: { href: `#/notes/${topic.id}` } })
    );
    grid.append(card);
  }
  container.append(grid);
}

function renderTopic(container, topic) {
  const progress = loadState(STORAGE_KEYS.progress, { attempts: [], manualWeak: [], studiedTopics: [] });
  if (!progress.studiedTopics.includes(topic.id)) {
    progress.studiedTopics.push(topic.id);
    saveState(STORAGE_KEYS.progress, progress);
  }
  const heading = createElement('div', { className: 'page-heading' });
  heading.append(createElement('div', { children: [
    createElement('a', { className: 'back-link', text: '← All topics', attrs: { href: '#/notes' } }),
    createElement('p', { className: 'eyebrow', text: `Topic ${topic.id}` }),
    createElement('h1', { text: topic.title }),
    createElement('p', { text: topic.summary })
  ] }));
  container.append(heading);

  const overview = createElement('section', { className: 'card note-overview' });
  overview.append(listBlock('Common exam patterns', topic.examPatterns, 'verified'), listBlock('Do not confuse', topic.doNotConfuse, 'course-specific'));
  container.append(overview);

  for (const section of topic.sections) {
    const card = createElement('section', { className: 'card note-section' });
    card.append(createElement('h2', { text: section.heading }));
    const list = createElement('ul', { className: 'study-list' });
    section.points.forEach((point) => list.append(createElement('li', { text: point })));
    card.append(list, createSourceChips(section.sourceRefs));
    container.append(card);
  }

  const actions = createElement('div', { className: 'button-row sticky-actions' });
  actions.append(
    createElement('a', { className: 'button button--secondary', text: 'Back to topics', attrs: { href: '#/notes' } }),
    createElement('a', { className: 'button', text: `Practise Topic ${topic.id}`, attrs: { href: `#/practice?topic=${topic.id}` } })
  );
  container.append(actions);
}

function listBlock(title, items, status) {
  const block = createElement('div', { className: 'overview-block' });
  block.append(createBadge(title, status));
  const list = createElement('ul');
  items.forEach((item) => list.append(createElement('li', { text: item })));
  block.append(list);
  return block;
}
