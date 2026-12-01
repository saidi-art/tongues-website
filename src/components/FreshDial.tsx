import type { DialPosition } from '../api/types'
import styles from './FreshDial.module.css'

const OPTIONS: { id: DialPosition; label: string }[] = [
  { id: 'fresh', label: 'Fresh' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'established', label: 'Established' },
]

type Props = {
  value: DialPosition
  onChange: (v: DialPosition) => void
  onReset: () => void
}

export function FreshDial({ value, onChange, onReset }: Props) {
  const showReset = value !== 'balanced'

  return (
    <div role="group" aria-labelledby="dial-label" className={styles.row}>
      <div className={styles.labelRow}>
        <span id="dial-label" className={`label ${styles.axis}`}>
          FRESH ↔ ESTABLISHED
        </span>
        {showReset ? (
          <button type="button" className={styles.reset} onClick={onReset}>
            Reset
          </button>
        ) : null}
      </div>
      <div className={styles.segments}>
        {OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={value === opt.id ? styles.selected : styles.option}
            aria-pressed={value === opt.id}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {value !== 'balanced' ? 'Results re-ordered' : ''}
      </p>
    </div>
  )
}