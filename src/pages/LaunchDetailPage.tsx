import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLaunch } from '../api/client'
import type { LaunchRecord } from '../api/types'
import { withUtm } from '../lib/utm'
import styles from './LaunchDetailPage.module.css'

export function LaunchDetailPage() {
  const { id = '' } = useParams()
  const [launch, setLaunch] = useState<LaunchRecord | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getLaunch(id)
      .then(setLaunch)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="small">Loading…</p>
  if (!launch) return <p>Launch not found.</p>

  return (
    <article className={styles.article}>
      <p className={`label ${styles.accent}`}>First seen</p>
      <h1 className="heading-1">{launch.title}</h1>
      <p className="small">
        Translated from {launch.sourceLanguage} · Show original
      </p>
      <p className="body">{launch.snippet}</p>
      <p className="small">
        {launch.sourceName} · {launch.sourceType}
      </p>
      <div className={styles.actions}>
        <a href={withUtm(launch.sourceUrl)} rel="noopener noreferrer">
          Open source page
        </a>
        <Link to={`/search?q=${encodeURIComponent(launch.category)}`}>Back to results</Link>
      </div>
    </article>
  )
}