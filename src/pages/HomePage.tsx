import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getHomeStrip } from '../api/client'
import type { HomeStripItem } from '../api/types'
import { HomeStrip } from '../components/HomeStrip'
import { SearchBox } from '../components/SearchBox'
import styles from './HomePage.module.css'

export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<HomeStripItem[]>([])

  useEffect(() => {
    getHomeStrip().then(setItems).catch(() => setItems([]))
  }, [])

  return (
    <div className={styles.hero}>
      <h1 className="display">Every new AI launch, first, in your language.</h1>
      <div className={styles.searchWrap}>
        <SearchBox
          value={query}
          onChange={setQuery}
          onSubmit={(q) => navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')}
          helper="Searching 7 languages · results in English"
          compactHint
        />
      </div>
      <div className={styles.stripWrap}>
        <HomeStrip items={items} />
      </div>
    </div>
  )
}