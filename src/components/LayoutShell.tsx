import { useEffect, useId, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import styles from './LayoutShell.module.css'

type Props = {
  footerVariant?: 'full' | 'links'
}

export function LayoutShell({ footerVariant = 'full' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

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
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>
      </header>
      {menuOpen ? (
        <>
          <button
            type="button"
            className={styles.menuScrim}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav id={menuId} className={styles.menuPanel} aria-label="Mobile menu">
            <Link to="/how-ranking-works" onClick={() => setMenuOpen(false)}>
              How ranking works
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link to="/privacy" onClick={() => setMenuOpen(false)}>
              Privacy
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact and takedowns
            </Link>
          </nav>
        </>
      ) : null}
      <main className="app-main">
        <Outlet />
      </main>
      <div className={styles.footerWrap}>
        <SiteFooter variant={footerVariant} />
      </div>
    </div>
  )
}