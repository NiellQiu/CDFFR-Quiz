export function parseRoute(hash = '') {
  const cleaned = hash.replace(/^#\/?/, '').replace(/^\//, '');
  const [pathPart, queryPart = ''] = cleaned.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const query = Object.fromEntries(new URLSearchParams(queryPart));
  if (parts.length === 0) return { page: 'dashboard', params: query };
  const [page, a, b] = parts;
  const allowed = new Set(['dashboard','notes','practice','exam','weak','paper2','checklist','sources']);
  if (!allowed.has(page)) return { page: 'dashboard', params: {} };
  if (page === 'notes' && a) return { page, params: { ...query, topicId: Number(a) } };
  if (page === 'exam' && a) return { page, params: { ...query, setId: a, view: b || 'setup' } };
  return { page, params: query };
}

export function startRouter(onRoute) {
  const handler = () => onRoute(parseRoute(globalThis.location?.hash || ''));
  globalThis.addEventListener?.('hashchange', handler);
  handler();
  return () => globalThis.removeEventListener?.('hashchange', handler);
}
