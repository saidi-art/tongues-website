import { Link } from 'react-router-dom'
import type { HomeLanguageCount, HomeStripItem } from '../api/types'
import styles from './HomeStrip.module.css'

type Props = {
  items: HomeStripItem[]
  languages?: HomeLanguageCount[]
  selectedLanguage: string | null
  onSelectLanguage: (code: string | null) => void
  updatedMinutesAgo?: number
}

const TYPE_LABEL: Record<string, string> = {
  model: 'Model',
  app: 'App',
  feature: 'Feature',
  research: 'Research',
  hardware: 'Hardware',
}

export function HomeStrip({ items, languages, selectedLanguage, onSelectLanguage, updatedMinutesAgo = 4 }: Props) {
  return (
    <section className={styles.section} aria-labelledby="new-today">
      <div className={styles.head}>
        <h2 id="new-today" className={`label ${styles.accent}`}>
          NEW TODAY
        </h2>
        <span className={`small ${styles.updated}`}>Updated {updatedMinutesAgo} min ago</span>
      </div>
      {languages && languages.length > 1 && (
        <div className={styles.langRow} role="group" aria-label="Filter launches by language">
          <button
            type="button"
            className={`${styles.chip} ${selectedLanguage === null ? styles.chipActive : ''}`}
            onClick={() => onSelectLanguage(null)}
          >
            All languages
          </button>
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`${styles.chip} ${selectedLanguage === lang.code ? styles.chipActive : ''}`}
              onClick={() => onSelectLanguage(lang.code === selectedLanguage ? null : lang.code)}
            >
              {lang.label} <span className={styles.chipCount}>{lang.count}</span>
            </button>
          ))}
        </div>
      )}
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.row}>
            <Link to={`/launch/${item.id}`} className={styles.title}>
              {item.title}
            </Link>
            {item.originalTitle && item.originalTitle !== item.title && (
              <span className={styles.original} lang={item.sourceLanguage}>
                {' '}
                ({item.originalTitle})
              </span>
            )}
            {item.launchType && (
              <span className={styles.badge}>{TYPE_LABEL[item.launchType] ?? item.launchType}</span>
            )}
            {item.snippet && <p className={`small ${styles.snippet}`}>{item.snippet}</p>}
            <p className={`small ${styles.meta}`}>
              First seen {item.firstSeenLabel} · from {item.sourceLanguage}
            </p>
          </li>
        ))}
      </ul>
      <Link to="/week" className={styles.cta}>
        See all of this week&apos;s launches
      </Link>
    </section>
  )
}
