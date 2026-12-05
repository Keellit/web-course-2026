import { getDb } from './db.js';

import { selectSql, buildFilterQuery } from './query.js';

export function listCategories() {
  return getDb().prepare('SELECT id, name, type FROM categories ORDER BY id').all();
}
export function createCategory(value) {
  const db = getDb();
  const result = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(value.name, value.type);
  return db.prepare('SELECT id, name, type FROM categories WHERE id = ?').get(result.lastInsertRowid);
}
export function findTransaction(id) {
  return getDb().prepare(`${selectSql} WHERE t.id = ?`).get(id);
}
export function listTransactions(filters) {
  const { sql, params } = buildFilterQuery(filters);
  return getDb().prepare(sql).all(...params);
}
export function createTransaction(value) {
  const result = getDb().prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
    .run(value.amount, value.category_id, value.date, value.comment);
  return findTransaction(result.lastInsertRowid);
}
export function updateTransaction(id, value) {
  const result = getDb().prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
    .run(value.amount, value.category_id, value.date, value.comment, id);
  return result.changes ? findTransaction(id) : null;
}
export function deleteTransaction(id) {
  return getDb().prepare('DELETE FROM transactions WHERE id = ?').run(id).changes > 0;
}
