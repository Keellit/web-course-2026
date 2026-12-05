import path from 'node:path';
import Database from 'better-sqlite3';
import seed from './seed.json';

// На Vercel доступна для записи только временная директория /tmp.
const filename = process.env.SALDO_DB_PATH || (process.env.VERCEL
  ? '/tmp/saldo-database.sqlite' : path.join(process.cwd(), 'database.sqlite'));

function initialize(db) {
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      comment TEXT,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);
  db.transaction(() => {
    if (db.prepare('SELECT COUNT(*) AS count FROM categories').get().count) return;
    const addCategory = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
    const addTransaction = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)');
    const ids = new Map();
    seed.categories.forEach(c => ids.set(c.id, Number(addCategory.run(c.name, c.type).lastInsertRowid)));
    seed.transactions.forEach(t => addTransaction.run(t.amount, ids.get(t.categoryId), t.date, t.comment));
  }).immediate();
}

// Ленивое подключение: не открываем SQLite во время next build.
export function getDb() {
  if (!globalThis.__saldoDatabase) {
    const db = new Database(filename);
    try { initialize(db); } catch (error) { db.close(); throw error; }
    globalThis.__saldoDatabase = db;
  }
  return globalThis.__saldoDatabase;
}
