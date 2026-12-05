'use client';
import { useState } from 'react';
import { EMPTY_FILTERS } from '../lib/filters.js';
export default function Filters({ initial, categories, busy, onApply }) {
  const [values, setValues] = useState(initial);
  const change = e => setValues(prev => ({ ...prev, [e.target.name]: e.target.value }));
  function submit(e) { e.preventDefault(); onApply(values); }
  function reset() { setValues({ ...EMPTY_FILTERS }); onApply({ ...EMPTY_FILTERS }); }
  return <form className="filters-form" onSubmit={submit} aria-label="Фильтры операций">
    <fieldset disabled={busy} className="bare-fieldset"><div className="filter-grid">
      <label className="field"><span className="field-label">Тип</span><select name="type" value={values.type} onChange={change}><option value="">Все типы</option><option value="income">Доходы</option><option value="expense">Расходы</option></select></label>
      <label className="field"><span className="field-label">Категория</span><select name="category_id" value={values.category_id} onChange={change}><option value="">Все категории</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name} ({c.type === 'income' ? 'доход' : 'расход'})</option>)}</select></label>
      <label className="field"><span className="field-label">С даты</span><input name="from" type="date" value={values.from} onChange={change}/></label>
      <label className="field"><span className="field-label">По дату</span><input name="to" type="date" value={values.to} onChange={change}/></label>
    </div><div className="filter-actions"><button className="cancel-button" type="submit">Применить</button><button className="cancel-button" type="button" onClick={reset}>Сбросить фильтры</button></div></fieldset>
  </form>;
}
