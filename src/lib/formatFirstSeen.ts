/** Short relative label for home strip (e.g. "2 h ago"). */
export function formatFirstSeen(iso: string): string {
  const t = +new Date(iso)
  if (Number.isNaN(t)) return '—'
  const mins = Math.max(0, Math.floor((Date.now() - t) / 60_000))
  if (mins < 60) return `${mins || 1} min ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 48) return `${hrs} h ago`
  const days = Math.floor(hrs / 24)
  return `${days} d ago`
}