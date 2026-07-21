import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../data/topics.js';
import { QUESTIONS } from '../data/questions.js';
import { EXAM_SETS } from '../data/exam-sets.js';
import { PAPER2_SECTIONS, PAPER2_CHECKLIST } from '../data/paper2.js';
import { ACCURACY_STATUSES } from '../data/sources.js';

const topicIds = new Set(TOPICS.map((topic) => topic.id));

test('contains exactly nine unique audited topics', () => {
  assert.equal(TOPICS.length, 9);
  assert.equal(topicIds.size, 9);
  assert.deepEqual([...topicIds].sort((a,b) => a-b), [1,2,3,4,5,6,7,8,9]);
  for (const topic of TOPICS) {
    assert.ok(topic.title);
    assert.ok(topic.summary);
    assert.ok(Array.isArray(topic.sections) && topic.sections.length > 0);
    for (const section of topic.sections) {
      assert.ok(section.heading);
      assert.ok(Array.isArray(section.points) && section.points.length > 0);
      assert.ok(Array.isArray(section.sourceRefs) && section.sourceRefs.length > 0);
    }
  }
});

test('question bank has at least 140 valid unique MCQs', () => {
  assert.equal(QUESTIONS.length, 140);
  const ids = new Set();
  for (const question of QUESTIONS) {
    assert.ok(question.id);
    assert.ok(!ids.has(question.id), `duplicate id ${question.id}`);
    ids.add(question.id);
    assert.ok(topicIds.has(question.topic), `invalid topic ${question.topic}`);
    assert.equal(question.options.length, 4, `${question.id} must have 4 options`);
    assert.ok(Number.isInteger(question.correctOption));
    assert.ok(question.correctOption >= 0 && question.correctOption < 4);
    assert.ok(question.explanation);
    assert.ok(question.courseAnswer);
    assert.ok(Array.isArray(question.sourceRefs) && question.sourceRefs.length > 0);
    assert.ok(ACCURACY_STATUSES.includes(question.accuracyStatus));
    assert.ok(['easy','medium','hard'].includes(question.difficulty));
    assert.ok(Array.isArray(question.tags) && question.tags.length > 0);
    if (['ambiguous','malformed','technical-warning','course-specific'].includes(question.accuracyStatus)) {
      assert.ok(question.technicalNote, `${question.id} requires a technical note`);
    }
  }
});

test('provides exactly two stable disjoint 70-question exam sets', () => {
  assert.equal(EXAM_SETS.length, 2);
  const questionIds = new Set(QUESTIONS.map((q) => q.id));
  for (const set of EXAM_SETS) {
    assert.equal(set.questionIds.length, 70, `${set.id} must have 70 questions`);
    assert.equal(new Set(set.questionIds).size, 70, `${set.id} contains duplicates`);
    assert.ok(set.title);
    assert.ok(set.disclaimer);
    for (const id of set.questionIds) assert.ok(questionIds.has(id), `${set.id} missing ${id}`);
    const coveredTopics = new Set(set.questionIds.map((id) => QUESTIONS.find((q) => q.id === id).topic));
    assert.equal(coveredTopics.size, 9, `${set.id} must cover all topics`);
    for (const topic of coveredTopics) {
      const count = set.questionIds.filter((id) => QUESTIONS.find((q) => q.id === id).topic === topic).length;
      assert.ok(count >= 5, `${set.id} has insufficient Topic ${topic} coverage`);
    }
  }
  const [a, b] = EXAM_SETS.map((set) => new Set(set.questionIds));
  assert.equal([...a].filter((id) => b.has(id)).length, 0, 'Set A and Set B must not repeat questions');
  assert.equal(new Set([...a, ...b]).size, 140);
});

test('Paper 2 data covers six task sections and persistent checklist', () => {
  assert.equal(PAPER2_SECTIONS.length, 6);
  assert.ok(PAPER2_CHECKLIST.length >= 12);
  for (const section of PAPER2_SECTIONS) {
    assert.ok(section.title);
    assert.ok(section.summary);
    assert.ok(section.deliverables.length > 0);
    assert.ok(section.steps.length > 0);
    assert.ok(section.photos.length > 0);
    assert.ok(section.caseNotes.length > 0);
    assert.ok(section.mistakes.length > 0);
    assert.ok(section.sourceRefs.length > 0);
  }
});

test('contains all 30 candidate-shared practice questions and no duplicate prompts', () => {
  assert.equal(QUESTIONS.filter((q) => q.sourceType === 'candidate-shared').length, 30);
  assert.equal(new Set(QUESTIONS.map((q) => q.prompt)).size, QUESTIONS.length);
});
