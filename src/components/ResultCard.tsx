import { Link } from 'react-router-dom'
import type { LaunchRecord } from '../api/types'
import styles from './ResultCard.module.css'

type Props = {
  launch: LaunchRecord
  onWhy: (id: string) => void
}

function freshnessLabel(iso: string) {
  const h = (Date.now() - Date.parse(iso)) / 3600_000
  if (h < 24) return `First seen ${Math.max(1, Math.round(h))} h ago`
  const d = Math.round(h / 24)
  if (d < 7) return `This week · ${d} days ago`
  return new Date(iso).toLocaleDateString()
}

export function ResultCard({ launch, onWhy }: Props) {
  const fresh = freshnessLabel(launch.firstSeenAt)
  const isRecent = (Date.now() - Date.parse(launch.firstSeenAt)) / 3600_000 < 24

  return (
    <article className={styles.card}>
      <div className={styles.badges}>
        <span className={isRecent ? styles.freshBadge : styles.neutralBadge}>{fresh}</span>
        <span className={styles.langChip}>{launch.languageCount} languages</span>
      </div>
      <h2 className={`result-title ${styles.title}`}>
        <Link to={`/launch/${launch.id}`}>{launch.title}</Link>
      </h2>
      <p className={`small ${styles.meta}`}>
        Translated from {launch.sourceLanguage} ·{' '}
        <button type="button" className={styles.textBtn}>
          Show original
        </button>
      </p>
      <p className={`small ${styles.meta}`}>
        {launch.sourceName} · {launch.sourceType}
      </p>
      {launch.translationState === 'pending' ? (
        <p className="small">Translating…</p>
      ) : null}
      {launch.translationState === 'failed' ? (
        <p className="small">
          Translation unavailable · <button type="button">Try again</button>
        </p>
      ) : null}
      {launch.translationState === 'low_confidence' ? (
        <p className={`small ${styles.caution}`}>Translation may be inaccurate · Show original</p>
      ) : null}
      {launch.claimNotShown ? (
        <p className={`small ${styles.caution}`}>Makers claim {launch.claimNotShown} · not shown</p>
      ) : null}
      <p className={`body ${styles.snippet}`}>{launch.snippet}</p>
      <button type="button" className={styles.why} onClick={() => onWhy(launch.id)}>
        Why this result?
      </button>
    </article>
  )
}