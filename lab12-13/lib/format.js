export function money(amount) {
  return new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount) + ' BYN';
}
export function dateLabel(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });
}
export function today() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function getTotals(items) {
  const totals = items.reduce((acc, item) => ({ ...acc, [item.type]: acc[item.type] + item.amount }), { income: 0, expense: 0 });
  return { ...totals, balance: totals.income - totals.expense };
}
