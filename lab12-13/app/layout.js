import Link from 'next/link';
import './globals.css';

export const metadata = { title: 'saldo. — личные финансы', description: 'Saldo — простой учёт доходов и расходов.' };
export default function RootLayout({ children }) {
  return <html lang="ru"><body>
    <header className="site-header"><div className="container header-content">
      <Link href="/" className="brand" aria-label="Saldo — на главную">saldo<span>.</span></Link>
      <nav className="main-nav" aria-label="Навигация"><Link href="/">Обзор</Link><Link href="/#transactions">Операции</Link><Link href="/add">Добавить</Link></nav>
      <span className="local-badge"><span className="online-dot"/> Next.js</span>
    </div></header>
    <main className="container">{children}</main>
    <footer className="site-footer"><div className="container footer-content"><strong>saldo<span>.</span></strong><span>Меньше хаоса. Больше контроля.</span><small>JS &amp; веб-разработка · Лабораторная №12–13</small></div></footer>
  </body></html>;
}
