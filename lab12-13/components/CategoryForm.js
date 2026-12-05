'use client';
import { useState } from 'react';
export default function CategoryForm({ busy, onCreate }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  async function submit(e) { e.preventDefault(); if (await onCreate({ name: name.trim(), type })) setName(''); }
  return <section className="category-editor"><h3>Своя категория</h3><p>Добавьте категорию доходов или расходов.</p><form onSubmit={submit}><fieldset className="bare-fieldset" disabled={busy}>
    <label className="field"><span className="field-label">Название</span><input required maxLength={60} placeholder="Например, Книги" value={name} onChange={e => setName(e.target.value)}/></label>
    <label className="field"><span className="field-label">Тип категории</span><select value={type} onChange={e => setType(e.target.value)}><option value="expense">Расход</option><option value="income">Доход</option></select></label>
    <button className="cancel-button category-button" type="submit">＋ Добавить категорию</button>
  </fieldset></form></section>;
}
