import { Link } from 'react-router-dom'
import type { HomeStripItem } from '../api/types'
import styles from './HomeStrip.module.css'

type Props = {
  items: HomeStripItem[]
  updatedMinutesAgo?: number
}

export function HomeStrip({ items, updatedMinutesAgo = 4 }: Props) {
  return (
    <section className={styles.section} aria-labelledby="new-today">
      <div className={styles.head}>
        <h2 id="new-today" className={`label ${styles.accent}`}>
          NEW TODAY
        </h2>
        <span className={`small ${styles.updated}`}>Updated {updatedMinutesAgo} min ago</span>
      </div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.row}>
            <Link to={`/launch/${item.id}`} className={styles.title}>
              {item.title}
            </Link>
            <p className={`small ${styles.meta}`}>
              First seen {item.firstSeenLabel} · from {item.sourceLanguage} · {item.category}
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