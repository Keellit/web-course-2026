import Link from 'next/link';
import { money, dateLabel } from '../lib/format.js';
export default function TransactionList({ transactions, busy, onDelete }) {
  return <div className="transaction-list">{transactions.length === 0 && !busy && <p className="empty-state">Нет операций по выбранным фильтрам.</p>}{transactions.map(item => <article className="transaction" key={item.id}>
    <span className={`transaction-icon ${item.type}`}>{item.type === 'income' ? '↙' : '↗'}</span>
    <div className="transaction-info"><h3 className="transaction-name"><Link className="detail-link" href={`/transaction/${item.id}`}>{item.category_name}</Link></h3><p className="transaction-comment">{item.comment || 'Без комментария'}</p></div>
    <div className="transaction-details"><strong className={`transaction-amount ${item.type}`}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</strong><time className="transaction-date" dateTime={item.date}>{dateLabel(item.date)}</time></div>
    <div className="transaction-actions"><Link className="action-button" href={`/transaction/${item.id}`} title="Открыть и редактировать" aria-label={`Редактировать: ${item.category_name}`}>✎</Link><button className="action-button" data-action="delete" type="button" disabled={busy} onClick={() => onDelete(item.id)} aria-label={`Удалить: ${item.category_name}`}>×</button></div>
  </article>)}</div>;
}
