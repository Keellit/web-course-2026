'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import * as api from '../lib/api.js';
import { EMPTY_FILTERS, readFilters, saveFilters } from '../lib/filters.js';
import Summary from './Summary.js';
import Filters from './Filters.js';
import TransactionList from './TransactionList.js';
import Notice from './Notice.js';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const initial = readFilters();
        const [cats, items] = await Promise.all([api.getCategories(), api.getTransactions(initial)]);
        if (active) { setCategories(cats); setTransactions(items); setFilters(initial); setReady(true); }
      } catch (e) { if (active) setError(e.message); }
      finally { if (active) setBusy(false); }
    }
    load();
    return () => { active = false; };
  }, []);

  async function applyFilters(values) {
    if (busy) return;
    setBusy(true); setError('');
    try {
      if (values.from && values.to && values.from > values.to) throw new Error('Начальная дата не может быть позже конечной.');
      const items = await api.getTransactions(values);
      setTransactions(items); setFilters(values); saveFilters(values);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    if (busy || !window.confirm('Удалить эту операцию?')) return;
    setBusy(true); setError('');
    try { await api.deleteTransaction(id); setNotice('Операция удалена.'); setTransactions(await api.getTransactions(filters)); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <>
    <Summary transactions={transactions}/>
    <Notice message={error} onClose={() => setError('')}/>
    <Notice message={notice} kind="success" onClose={() => setNotice('')}/>
    <section className="panel transactions-panel full-panel" id="transactions">
      <div className="panel-head transaction-head"><div><span className="panel-index">02 / ИСТОРИЯ</span><h2>Ваши операции<span className="green-period">.</span></h2><p>Все записи из вашей базы данных.</p></div><span className="count-badge">Операций: {transactions.length}</span></div>
      <Link className="primary-button add-link" href="/add">Добавить операцию <span aria-hidden="true">↗</span></Link>
      {ready && <Filters initial={filters} categories={categories} busy={busy} onApply={applyFilters}/>}
      {!ready && !busy && <button className="cancel-button" onClick={() => window.location.reload()}>Повторить загрузку</button>}
      <div className="list-caption"><span>СПИСОК ОПЕРАЦИЙ</span><span>СНАЧАЛА НОВЫЕ</span></div>
      {busy && <div className="loading" role="status"><span className="spinner"/> Загружаем операции…</div>}
      {ready && <TransactionList transactions={transactions} busy={busy} onDelete={remove}/>}
    </section>
  </>;
}
