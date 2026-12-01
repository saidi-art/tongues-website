export function formatFirstSeen(iso: string): string {
  const ms = Date.now() - Date.parse(iso)
  if (Number.isNaN(ms)) return iso
  const hours = Math.floor(ms / 3_600_000)
  if (hours < 1) {
    const mins = Math.max(1, Math.floor(ms / 60_000))
    return `${mins} min ago`
  }
  if (hours < 24) return `${hours} h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}