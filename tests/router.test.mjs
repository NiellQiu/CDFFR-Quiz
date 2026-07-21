import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute } from '../scripts/router.js';

test('parses dashboard and invalid routes safely', () => {
  assert.deepEqual(parseRoute(''), { page: 'dashboard', params: {} });
  assert.deepEqual(parseRoute('#/unknown'), { page: 'dashboard', params: {} });
});

test('parses topic, exam set and practice query routes', () => {
  assert.deepEqual(parseRoute('#/notes/5'), { page: 'notes', params: { topicId: 5 } });
  assert.deepEqual(parseRoute('#/exam/set-b'), { page: 'exam', params: { setId: 'set-b', view: 'setup' } });
  assert.deepEqual(parseRoute('#/practice?topic=3'), { page: 'practice', params: { topic: '3' } });
});
