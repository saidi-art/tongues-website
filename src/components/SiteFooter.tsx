import { Link } from 'react-router-dom'
import styles from './SiteFooter.module.css'

const LANGS = [
  'English',
  '中文（简体）',
  '日本語',
  '한국어',
  'Français',
  'Deutsch',
  'Español',
]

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
        <Link to="/pricing">API pricing</Link>
        <Link to="/contact">Contact and takedowns</Link>
      </nav>
      {variant === 'full' ? (
        <>
          <label className={styles.langLabel} htmlFor="ui-language">
            LANGUAGE
          </label>
          <select id="ui-language" className={styles.langSelect} defaultValue="en" aria-label="Interface language">
            {LANGS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <p className={`small ${styles.disclaimer}`}>
            Translations are machine-made. Claims stay the makers&apos; until shown. © 2026 Tongues
          </p>
        </>
      ) : null}
    </footer>
  )
}