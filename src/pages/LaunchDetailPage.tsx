import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getLaunch, getWhy } from '../api/client'
import type { LaunchRecord } from '../api/types'
import { AiSummaryLabel } from '../components/AiSummaryLabel'
import { WhyPanel } from '../components/WhyPanel'
import { useDial } from '../context/DialContext'
import { formatFirstSeen } from '../lib/formatFirstSeen'
import { withUtm } from '../lib/utm'
import styles from './LaunchDetailPage.module.css'

export function LaunchDetailPage() {
  const { id = '' } = useParams()
  const [searchParams] = useSearchParams()
  const { dial } = useDial()
  const [launch, setLaunch] = useState<LaunchRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [whyOpen, setWhyOpen] = useState(false)
  const [whyPayload, setWhyPayload] = useState<Awaited<ReturnType<typeof getWhy>>>(null)

  useEffect(() => {
    setLoading(true)
    getLaunch(id)
      .then(setLaunch)
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!whyOpen || !id) return
    getWhy(id, dial).then(setWhyPayload)
  }, [whyOpen, id, dial])

  if (loading) return <p className="small">Loading…</p>
  if (!launch) return <p>Launch not found.</p>

  const sources = launch.sources ?? [{ name: launch.sourceName, type: launch.sourceType, url: launch.sourceUrl }]
  const backQuery = searchParams.get('q')
  const backHref = backQuery ? `/search?q=${encodeURIComponent(backQuery)}` : '/search'

  return (
    <>
      <article className={styles.article}>
        <p className={`label ${styles.accent}`}>First seen · {formatFirstSeen(launch.firstSeenAt)}</p>
        <h1 className="heading-1">{launch.title}</h1>
        <p className="small">
          Translated from {launch.sourceLanguage} ·{' '}
          <Link to={`/launch/${launch.id}/original`} className={styles.inlineLink}>
            Show original
          </Link>
        </p>
        <AiSummaryLabel />
        <p className="body">{launch.snippet}</p>
        {launch.claimNotShown ? (
          <p className={`small ${styles.caution}`}>Makers claim {launch.claimNotShown} · not shown</p>
        ) : null}
        <section className={styles.sources} aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="heading-2">
            Sources
          </h2>
          <ul className={styles.sourceList}>
            {sources.map((s) => (
              <li key={`${s.name}-${s.url}`}>
                <a href={withUtm(s.url)} rel="noopener noreferrer" className={styles.sourceLink}>
                  {s.name}
                </a>
                <span className="small"> · {s.type}</span>
              </li>
            ))}
          </ul>
        </section>
        <button type="button" className={styles.whyLink} onClick={() => setWhyOpen(true)}>
          Why this result?
        </button>
        <div className={styles.actions}>
          <a href={withUtm(launch.sourceUrl)} rel="noopener noreferrer" className={styles.actionLink}>
            Open source page
          </a>
          <Link to={`/launch/${launch.id}/translated`} className={styles.actionLink}>
            Read translated page
          </Link>
          <Link to={backHref} className={styles.actionLink}>
            Back to results
          </Link>
        </div>
      </article>
      <WhyPanel
        open={whyOpen}
        title={launch.title}
        payload={whyPayload}
        onClose={() => setWhyOpen(false)}
      />
    </>
  )
}