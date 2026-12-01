import { Link, Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import styles from './LayoutShell.module.css'

type Props = {
  footerVariant?: 'full' | 'links'
}

export function LayoutShell({ footerVariant = 'full' }: Props) {
  return (
    <div className="app-shell">
      <header className={styles.header}>
        <Link to="/" className={styles.brand} aria-label="Tongues home">
          <img src="/tongues-mark.svg" alt="" width={28} height={28} className={styles.mark} />
          <span className={styles.wordmark}>Tongues</span>
        </Link>
        <nav className={styles.nav} aria-label="Site">
          <Link to="/how-ranking-works">How ranking works</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <div className={styles.footerWrap}>
        <SiteFooter variant={footerVariant} />
      </div>
    </div>
  )
}