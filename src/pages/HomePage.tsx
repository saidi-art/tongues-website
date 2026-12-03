import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getHomeLanguages, getHomeStrip } from '../api/client'
import type { HomeLanguageCount, HomeStripItem } from '../api/types'
import { HomeStrip } from '../components/HomeStrip'
import { SearchBox } from '../components/SearchBox'
import styles from './HomePage.module.css'

export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<HomeStripItem[]>([])
  const [languages, setLanguages] = useState<HomeLanguageCount[]>([])
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null)

  useEffect(() => {
    getHomeStrip().then(setItems).catch(() => setItems([]))
    getHomeLanguages().then(setLanguages).catch(() => setLanguages([]))
  }, [])

  const visible = selectedLanguage
    ? items.filter((item) => item.sourceLanguage === selectedLanguage)
    : items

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
        <HomeStrip
          items={visible}
          languages={languages}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={setSelectedLanguage}
        />
      </div>
    </div>
  )
}
