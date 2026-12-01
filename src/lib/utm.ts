export function withUtm(url: string, campaign = 'outbound'): string {
  try {
    const u = new URL(url)
    u.searchParams.set('utm_source', 'tongues')
    u.searchParams.set('utm_medium', 'web')
    u.searchParams.set('utm_campaign', campaign)
    return u.toString()
  } catch {
    return url
  }
}