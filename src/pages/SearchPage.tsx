import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getWhy, searchLaunches } from '../api/client'
import type { LaunchRecord, WhyPayload } from '../api/types'
import { useDial } from '../context/DialContext'
import { FreshDial } from '../components/FreshDial'
import { ResultCard } from '../components/ResultCard'
import { SearchBox } from '../components/SearchBox'
import { WhyPanel } from '../components/WhyPanel'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const { dial, setDial, resetDial } = useDial()
  const [input, setInput] = useState(q)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [results, setResults] = useState<LaunchRecord[]>([])
  const [meta, setMeta] = useState({ total: 0, langs: 0 })
  const [whyId, setWhyId] = useState<string | null>(null)
  const [why, setWhy] = useState<WhyPayload | null>(null)

  const activeTitle = useMemo(
    () => results.find((r) => r.id === whyId)?.title,
    [results, whyId],
  )

  useEffect(() => {
    setInput(q)
  }, [q])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)
    searchLaunches(q, dial)
      .then((res) => {
        if (cancelled) return
        setResults(res.results)
        setMeta({ total: res.total, langs: res.languageCount })
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [q, dial])

  useEffect(() => {
    if (!whyId) {
      setWhy(null)
      return
    }
    getWhy(whyId, dial).then(setWhy)
  }, [whyId, dial])

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <SearchBox value={input} onChange={setInput} onSubmit={(v) => setParams(v ? { q: v } : {})} />
        <FreshDial value={dial} onChange={setDial} onReset={resetDial} />
      </aside>
      <section className={styles.results} aria-busy={loading}>
        <p className={`small ${styles.metaRow}`}>
          <span>
            {meta.total} launches from {meta.langs} languages · newest first
          </span>
          <Link to="/how-ranking-works" className={styles.rankingLink}>
            How ranking works
          </Link>
        </p>
        {loading ? <p className="small">Searching 7 languages…</p> : null}
        {error ? (
          <div role="alert">
            <p className="heading-2">Something went wrong on our side.</p>
            <button type="button" onClick={() => setParams({ q })}>
              Try again
            </button>
          </div>
        ) : null}
        {!loading && !error && results.length === 0 && q ? (
          <p>No launches match “{q}”. Check the spelling, try broader words, or move the dial towards Established.</p>
        ) : null}
        <ul className={styles.list}>
          {results.map((r) => (
            <li key={r.id}>
              <ResultCard launch={r} onWhy={setWhyId} />
            </li>
          ))}
        </ul>
      </section>
      <WhyPanel open={Boolean(whyId)} title={activeTitle} payload={why} onClose={() => setWhyId(null)} />
    </div>
  )
}