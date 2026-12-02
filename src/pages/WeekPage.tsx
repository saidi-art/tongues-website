import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getWeekLaunches } from '../api/client'
import type { HomeStripItem } from '../api/types'
import styles from '../components/HomeStrip.module.css'

export function WeekPage() {
  const [items, setItems] = useState<HomeStripItem[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    getWeekLaunches()
      .then((res) => {
        if (cancelled) return
        setItems(res)
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setFailed(true)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <article>
      <h1 className="heading-1">This week's launches</h1>
      {loading && <p className="body">Loading the week's launches…</p>}
      {failed && <p className="body">Couldn't load the list right now. Try again shortly.</p>}
      {!loading && !failed && items.length === 0 && (
        <p className="body">No launches recorded this week yet.</p>
      )}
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
    </article>
  )
}
