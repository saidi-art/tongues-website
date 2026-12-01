import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { WhyPayload } from '../api/types'
import styles from './WhyPanel.module.css'

type Props = {
  open: boolean
  title?: string
  payload: WhyPayload | null
  onClose: () => void
}

export function WhyPanel({ open, title, payload, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open || !payload) return null

  return (
    <>
      <button type="button" className={styles.scrim} aria-label="Close panel" onClick={onClose} />
      <aside className={styles.panel} role="dialog" aria-labelledby="why-title" aria-modal="true">
        <div className={styles.head}>
          <h2 id="why-title" className="heading-2">
            Why this result?
          </h2>
          <button type="button" ref={closeRef} className={styles.close} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {title ? <p className="result-title">{title}</p> : null}
        <ul className={styles.list}>
          {payload.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {payload.claimNotShown ? (
          <p className={`small ${styles.caution}`}>Makers claim {payload.claimNotShown} · not shown</p>
        ) : null}
        <Link to="/how-ranking-works" className={styles.rankLink} onClick={onClose}>
          How ranking works
        </Link>
      </aside>
    </>
  )
}