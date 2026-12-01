import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { DialPosition } from '../api/types'

type DialContextValue = {
  dial: DialPosition
  setDial: (d: DialPosition) => void
  resetDial: () => void
}

const DialContext = createContext<DialContextValue | null>(null)

export function DialProvider({ children }: { children: ReactNode }) {
  const [dial, setDial] = useState<DialPosition>('balanced')
  const value = useMemo(
    () => ({
      dial,
      setDial,
      resetDial: () => setDial('balanced'),
    }),
    [dial],
  )
  return <DialContext.Provider value={value}>{children}</DialContext.Provider>
}

export function useDial() {
  const ctx = useContext(DialContext)
  if (!ctx) throw new Error('useDial requires DialProvider')
  return ctx
}