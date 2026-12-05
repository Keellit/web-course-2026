'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '../lib/api.js';
import TransactionForm from './TransactionForm.js';
import CategoryForm from './CategoryForm.js';
import Notice from './Notice.js';

export default function OperationEditor({ initial, onSaved }) {
  const router = useRouter();
  const [categories, setCategories] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      try { const items = await api.getCategories(); if (active) setCategories(items); }
      catch (e) { if (active) setError(e.message); }
    }
    load();
    return () => { active = false; };
  }, []);
  async function save(item) {
    if (busy) return;
    setError(''); setSuccess('');
    if (!Number.isFinite(item.amount) || item.amount <= 0 || !item.category_id || !item.date) { setError('Проверьте сумму, категорию и дату.'); return; }
    setBusy(true);
    try {
      const result = initial ? await api.updateTransaction(initial.id, item) : await api.addTransaction(item);
      if (onSaved) onSaved(result); else router.push('/');
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  async function createCategory(item) {
    if (busy) return false;
    setError(''); setSuccess('');
    if (!item.name) { setError('Введите название категории.'); return false; }
    setBusy(true);
    try { const category = await api.addCategory(item); setCategories(prev => [...prev, category]); setSuccess('Категория добавлена.'); return true; }
    catch (e) { setError(e.message); return false; }
    finally { setBusy(false); }
  }
  return <section className="panel form-panel"><div className="panel-head"><span className="panel-index">03 / {initial ? 'РЕДАКТИРОВАТЬ' : 'ДОБАВИТЬ'}</span><h2>{initial ? 'Редактировать операцию' : 'Новая операция'}<span className="green-period">.</span></h2><p>Запишите движение средств — и баланс обновится автоматически.</p></div>
    <Notice message={error}/><Notice message={success} kind="success"/>
    {categories ? <><TransactionForm categories={categories} initial={initial} busy={busy} onSave={save}/><CategoryForm busy={busy} onCreate={createCategory}/></> : error ? <button className="cancel-button" onClick={() => window.location.reload()}>Повторить</button> : <p className="loading">Загружаем категории…</p>}
  </section>;
}
