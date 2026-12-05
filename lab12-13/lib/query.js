export const selectSql = `SELECT t.id, t.amount, t.category_id, t.date, t.comment,
  c.type, c.name AS category_name FROM transactions t
  JOIN categories c ON c.id = t.category_id`;

export function buildFilterQuery(filters) {
  const conditions = [], params = [];
  const fields = { category_id: 't.category_id = ?', type: 'c.type = ?', from: 't.date >= ?', to: 't.date <= ?' };
  Object.entries(fields).forEach(([key, condition]) => {
    if (filters[key] !== undefined) { conditions.push(condition); params.push(filters[key]); }
  });
  const where = conditions.length ? ` WHERE ${conditions.join(' AND ')}` : '';
  return { sql: `${selectSql}${where} ORDER BY t.date DESC, t.id DESC`, params };
}
