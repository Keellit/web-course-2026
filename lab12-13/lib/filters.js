export const EMPTY_FILTERS = { type: '', category_id: '', from: '', to: '' };
const KEY = 'saldo-next-filters';
export function readFilters() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    return Object.fromEntries(Object.keys(EMPTY_FILTERS).map(key => [key, typeof data?.[key] === 'string' ? data[key] : '']));
  } catch { return { ...EMPTY_FILTERS }; }
}
export function saveFilters(filters) {
  try { localStorage.setItem(KEY, JSON.stringify(filters)); } catch { /* Хранилище может быть отключено. */ }
}
