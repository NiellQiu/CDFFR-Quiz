import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreAnswers, getWeakTopics, toggleBookmark } from '../scripts/quiz.js';
import { createExamSession, submitExam } from '../scripts/exam.js';

const sampleQuestions = [
  { id: 'a', topic: 1, correctOption: 0 },
  { id: 'b', topic: 1, correctOption: 1 },
  { id: 'c', topic: 2, correctOption: 2 }
];

test('scores correct, incorrect and unanswered answers', () => {
  const result = scoreAnswers(sampleQuestions, { a: 0, b: 2 });
  assert.equal(result.correct, 1);
  assert.equal(result.incorrect, 1);
  assert.equal(result.unanswered, 1);
  assert.equal(result.total, 3);
  assert.equal(result.byTopic[1].attempted, 2);
  assert.equal(result.byTopic[2].unanswered, 1);
});

test('weak topics require at least three attempts and less than 70 percent', () => {
  const weak = getWeakTopics({
    attempts: [
      { topic: 1, correct: false },
      { topic: 1, correct: true },
      { topic: 1, correct: false },
      { topic: 2, correct: false },
      { topic: 2, correct: false }
    ],
    manualWeak: []
  });
  assert.deepEqual(weak.map((item) => item.topic), [1]);
});

test('toggles a bookmark without duplicating ids', () => {
  assert.deepEqual(toggleBookmark([], 'q1'), ['q1']);
  assert.deepEqual(toggleBookmark(['q1'], 'q1'), []);
  assert.deepEqual(toggleBookmark(['q1'], 'q2'), ['q1','q2']);
});

test('creates and submits a 70-question fixed exam session', () => {
  const set = { id: 'test', title: 'Test', questionIds: Array.from({ length: 70 }, (_, i) => `q${i}`) };
  const questions = set.questionIds.map((id, i) => ({ id, topic: (i % 9) + 1, correctOption: i % 4, options: ['A','B','C','D'] }));
  const session = createExamSession(set, questions, { durationMinutes: 70, seed: 42 });
  assert.equal(session.questionIds.length, 70);
  assert.deepEqual([...session.questionIds].sort(), [...set.questionIds].sort());
  assert.equal(Object.keys(session.optionOrders).length, 70);
  for (const question of questions) session.answers[question.id] = question.correctOption;
  const result = submitExam(session, questions);
  assert.equal(result.correct, 70);
  assert.equal(result.total, 70);
});
