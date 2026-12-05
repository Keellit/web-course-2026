'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '../lib/api.js';
import { money, dateLabel } from '../lib/format.js';
import OperationEditor from './OperationEditor.js';
import Notice from './Notice.js';

export default function TransactionDetails({ id }) {
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    let active = true;
    async function load() {
      try { const result = await api.getTransaction(id); if (active) setItem(result); }
      catch (e) { if (active) setError(e.message); }
      finally { if (active) setBusy(false); }
    }
    load(); return () => { active = false; };
  }, [id]);
  async function remove() {
    if (busy || !window.confirm('Удалить эту операцию?')) return;
    setBusy(true); setError('');
    try { await api.deleteTransaction(id); router.push('/'); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  function saved(value) { setItem(value); setEditing(false); }
  if (!item) return <section className="panel form-panel"><Notice message={error}/>{busy && <p className="loading">Загружаем операцию…</p>}</section>;
  return <><section className="panel form-panel"><div className="panel-head"><span className="panel-index">ОПЕРАЦИЯ / #{item.id}</span><h2>{item.category_name}<span className="green-period">.</span></h2></div><Notice message={error}/>
    <p className={`detail-amount transaction-amount ${item.type}`}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</p>
    <dl className="detail-data"><dt>Тип</dt><dd>{item.type === 'income' ? 'Доход' : 'Расход'}</dd><dt>Дата</dt><dd>{dateLabel(item.date)}</dd><dt>Категория</dt><dd>{item.category_name}</dd><dt>Комментарий</dt><dd>{item.comment || 'Без комментария'}</dd></dl>
    <div className="filter-actions"><button className="cancel-button" disabled={busy} onClick={() => setEditing(prev => !prev)}>{editing ? 'Отменить редактирование' : 'Редактировать'}</button><button className="cancel-button danger" disabled={busy || editing} onClick={remove}>Удалить</button></div>
  </section>{editing && <OperationEditor initial={item} onSaved={saved}/>}</>;
}
