import { useEffect, useId, useRef, type FormEvent } from 'react'
import styles from './SearchBox.module.css'

type Props = {
  value: string
  onChange: (v: string) => void
  onSubmit: (v: string) => void
  placeholder?: string
  helper?: string
  compactHint?: boolean
  inputRef?: React.RefObject<HTMLInputElement | null>
}

export function SearchBox({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search new AI launches',
  helper,
  compactHint,
  inputRef,
}: Props) {
  const id = useId()
  const localRef = useRef<HTMLInputElement>(null)
  const ref = inputRef ?? localRef

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !isTextInput(e.target)) {
        e.preventDefault()
        ref.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ref])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit(value.trim())
  }

  return (
    <div className={styles.wrap}>
      <form role="search" onSubmit={handleSubmit} className={styles.form}>
        <label htmlFor={id} className="sr-only">
          Search
        </label>
        <input
          id={id}
          ref={ref}
          type="search"
          className={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
        <kbd
          className={compactHint ? `${styles.hint} ${styles.hintCompact}` : styles.hint}
          aria-hidden="true"
        >
          /
        </kbd>
      </form>
      {helper ? (
        <p className={`small ${styles.helper} search-helper-narrow`}>{helper}</p>
      ) : null}
    </div>
  )
}

function isTextInput(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
}