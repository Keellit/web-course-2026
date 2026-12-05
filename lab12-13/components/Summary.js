import { getTotals, money } from '../lib/format.js';
export default function Summary({ transactions }) {
  const { income, expense, balance } = getTotals(transactions);
  return <section className="overview" id="overview">
    <div className="section-topline"><h2>01 <span>Общий обзор</span></h2><span>Ваши финансы в цифрах</span></div>
    <div className="stat-grid">
      <article className="stat-card stat-main"><div className="stat-heading"><span>Текущий баланс</span><span className="stat-icon">↗</span></div><p className="stat-value">{money(balance)}</p><p className="stat-note"><span className="small-square"/> Разница по выбранным фильтрам</p><span className="stat-watermark" aria-hidden="true">↗</span></article>
      <article className="stat-card stat-income"><div className="stat-heading"><span>Всего доходов</span><span className="stat-icon">＋</span></div><p className="stat-value">{money(income)}</p><p className="stat-note">По выбранным фильтрам</p><div className="stat-bars" aria-hidden="true">{Array.from({length:7},(_,i)=><i key={i}/>)}</div></article>
      <article className="stat-card stat-expense"><div className="stat-heading"><span>Всего расходов</span><span className="stat-icon">−</span></div><p className="stat-value">{money(expense)}</p><p className="stat-note">По выбранным фильтрам</p><div className="stat-rings" aria-hidden="true"><i/><i/></div></article>
    </div>
  </section>;
}
