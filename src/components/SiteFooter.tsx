import { Link } from 'react-router-dom'
import styles from './SiteFooter.module.css'

type Props = {
  variant?: 'full' | 'links'
}

export function SiteFooter({ variant = 'full' }: Props) {
  return (
    <footer className={styles.footer}>
      <nav className={styles.links} aria-label="Footer">
        <Link to="/about">About</Link>
        <Link to="/how-ranking-works">How ranking works</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/contact">Contact and takedowns</Link>
      </nav>
      {variant === 'full' ? (
        <p className={`small ${styles.disclaimer}`}>© 2026 Tongues</p>
      ) : null}
    </footer>
  )
}