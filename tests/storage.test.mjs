import test from 'node:test';
import assert from 'node:assert/strict';
import { createStorageAdapter, isStorageAvailable, loadState, saveState } from '../scripts/storage.js';

test('returns fallback when state is missing', () => {
  const storage = createStorageAdapter(new Map());
  assert.deepEqual(loadState('missing', { ok: true }, storage), { ok: true });
});

test('saves and loads JSON state', () => {
  const storage = createStorageAdapter(new Map());
  saveState('key', { value: 5 }, storage);
  assert.deepEqual(loadState('key', {}, storage), { value: 5 });
});

test('recovers from corrupt JSON', () => {
  const map = new Map([['bad', '{broken']]);
  const storage = createStorageAdapter(map);
  assert.deepEqual(loadState('bad', { clean: true }, storage), { clean: true });
});

test('detects available and unavailable storage', () => {
  assert.equal(isStorageAvailable(createStorageAdapter(new Map())), true);
  assert.equal(isStorageAvailable(null), false);
});
