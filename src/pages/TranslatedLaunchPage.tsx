import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLaunch } from '../api/client'
import type { LaunchRecord } from '../api/types'
import { AiSummaryLabel } from '../components/AiSummaryLabel'
import styles from './LaunchDetailPage.module.css'

export function TranslatedLaunchPage() {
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
      <h1 className="heading-1">{launch.title}</h1>
      <p className="small">Translated from {launch.sourceLanguage}</p>
      <AiSummaryLabel />
      <p className="body">{launch.snippet}</p>
      <Link to={`/launch/${launch.id}`} className={styles.actionLink}>
        Back to launch detail
      </Link>
    </article>
  )
}