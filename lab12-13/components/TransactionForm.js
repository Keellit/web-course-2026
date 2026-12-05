'use client';
import { useState } from 'react';
import { today } from '../lib/format.js';

export default function TransactionForm({ categories, initial, busy, onSave }) {
  const [form, setForm] = useState(() => initial ? { ...initial, category_id: String(initial.category_id), comment: initial.comment || '' } : { type: 'expense', amount: '', category_id: '', date: today(), comment: '' });
  function change(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value, ...(name === 'type' ? { category_id: '' } : {}) }));
  }
  function submit(e) {
    e.preventDefault();
    onSave({ type: form.type, amount: Number(form.amount), category_id: Number(form.category_id), date: form.date, comment: form.comment.trim() });
  }
  return <form onSubmit={submit}><fieldset disabled={busy} className="bare-fieldset">
    <fieldset className="type-fieldset"><legend className="field-label">Тип операции</legend><div className="type-switch">
      <label><input type="radio" name="type" value="expense" checked={form.type === 'expense'} onChange={change}/><span>− Расход</span></label>
      <label><input type="radio" name="type" value="income" checked={form.type === 'income'} onChange={change}/><span>＋ Доход</span></label>
    </div></fieldset>
    <div className="field"><label htmlFor="amount" className="field-label">Сумма, BYN</label><div className="amount-wrap"><input id="amount" name="amount" type="number" min="0.01" max="999999999" step="0.01" placeholder="0.00" required value={form.amount} onChange={change}/><span>BYN</span></div></div>
    <div className="form-row"><label className="field"><span className="field-label">Категория</span><select name="category_id" required value={form.category_id} onChange={change}><option value="">Выберите категорию</option>{categories.filter(c => c.type === form.type).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label className="field"><span className="field-label">Дата</span><input name="date" type="date" required value={form.date} onChange={change}/></label></div>
    <label className="field"><span className="field-label">Комментарий <span className="optional">необязательно</span></span><textarea name="comment" rows={3} maxLength={200} placeholder="Например, обед с друзьями" value={form.comment} onChange={change}/></label>
    <div className="form-buttons"><button type="submit" className="primary-button" disabled={busy}>{initial ? 'Сохранить изменения' : 'Добавить операцию'} <span aria-hidden="true">↗</span></button></div>
  </fieldset></form>;
}
