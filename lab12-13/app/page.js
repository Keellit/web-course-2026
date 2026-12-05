import Dashboard from '../components/Dashboard.js';

export default function Home() {
  return <>
    <section className="intro"><div><p className="eyebrow">ФИНАНСОВЫЙ ДНЕВНИК / 2026</p><h1>Деньги любят <em>ясность.</em></h1><p className="intro-text">Доходы, расходы и баланс — всё важное в одном месте.</p></div><div className="intro-decoration" aria-hidden="true">↗</div></section>
    <Dashboard />
  </>;
}
