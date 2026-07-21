export const STORAGE_KEYS = Object.freeze({
  progress: 'cdffr.progress.v1',
  settings: 'cdffr.settings.v1',
  bookmarks: 'cdffr.bookmarks.v1',
  paper2Checklist: 'cdffr.paper2Checklist.v1',
  examHistory: 'cdffr.examHistory.v1'
});

export function createStorageAdapter(backing) {
  if (backing instanceof Map) {
    return {
      getItem: (key) => backing.has(key) ? backing.get(key) : null,
      setItem: (key, value) => backing.set(key, String(value)),
      removeItem: (key) => backing.delete(key)
    };
  }
  return backing;
}

function browserStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
  } catch (_) {
    return null;
  }
  return null;
}


export function isStorageAvailable(storage = browserStorage()) {
  if (!storage) return false;
  const probe = '__cdffr_storage_probe__';
  try {
    storage.setItem(probe, '1');
    storage.removeItem(probe);
    return true;
  } catch (_) {
    return false;
  }
}

export function loadState(key, fallback, storage = browserStorage()) {
  if (!storage) return structuredCloneSafe(fallback);
  try {
    const raw = storage.getItem(key);
    if (raw == null) return structuredCloneSafe(fallback);
    return JSON.parse(raw);
  } catch (_) {
    try { storage.removeItem(key); } catch (_) {}
    return structuredCloneSafe(fallback);
  }
}

export function saveState(key, value, storage = browserStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

export function removeState(key, storage = browserStorage()) {
  if (!storage) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch (_) {
    return false;
  }
}

function structuredCloneSafe(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}
