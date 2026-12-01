import type { DialPosition, HomeStripItem, LaunchRecord, SearchResponse, WhyPayload } from './types'
import { stubHomeStrip, stubLaunches, stubWhy } from './stub-data'
import { apiFetch, useLiveApi } from './http'

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

function reorder(results: LaunchRecord[], dial: DialPosition): LaunchRecord[] {
  const copy = [...results]
  if (dial === 'fresh') {
    copy.sort((a, b) => +new Date(b.firstSeenAt) - +new Date(a.firstSeenAt))
  } else if (dial === 'established') {
    copy.reverse()
  }
  return copy
}

export async function searchLaunches(query: string, dial: DialPosition): Promise<SearchResponse> {
  if (useLiveApi()) {
    const res = await apiFetch(`/v1/search?q=${encodeURIComponent(query)}&dial=${dial}`)
    if (!res.ok) throw new Error('search_failed')
    return res.json() as Promise<SearchResponse>
  }

  await delay(320)
  const q = query.trim().toLowerCase()
  const filtered = q
    ? stubLaunches.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.snippet.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q),
      )
    : stubLaunches

  return {
    query,
    dial,
    total: filtered.length,
    languageCount: 5,
    results: reorder(filtered, dial),
    updatedMinutesAgo: 4,
  }
}

/** Home \u201cNew today\u201d strip (not pipeline `/slots` LLM keys). */
export async function getHomeStrip(): Promise<HomeStripItem[]> {
  if (useLiveApi()) {
    const res = await apiFetch('/v1/home/strip')
    if (!res.ok) throw new Error('home_failed')
    return res.json() as Promise<HomeStripItem[]>
  }
  await delay(120)
  return stubHomeStrip
}

export async function getLaunch(id: string): Promise<LaunchRecord | null> {
  if (useLiveApi()) {
    const res = await apiFetch(`/v1/launches/${encodeURIComponent(id)}`)
    if (res.status === 404) return null
    if (!res.ok) throw new Error('launch_failed')
    return res.json() as Promise<LaunchRecord>
  }
  await delay(100)
  const hit = stubLaunches.find((l) => l.id === id)
  if (hit) return hit
  const strip = stubHomeStrip.find((h) => h.id === id)
  if (!strip) return null
  return {
    id: strip.id,
    title: strip.title,
    sourceLanguage: strip.sourceLanguage,
    category: strip.category,
    sourceName: 'Tongues demo',
    sourceType: 'stub',
    sourceUrl: 'https://kubeai.info',
    firstSeenAt: new Date().toISOString(),
    languageCount: 2,
    snippet: 'Stub launch detail for Phase 1 shell.',
    translationState: 'ready',
  }
}

export async function getWhy(launchId: string, dial: DialPosition): Promise<WhyPayload | null> {
  if (useLiveApi()) {
    const res = await apiFetch(`/v1/launches/${encodeURIComponent(launchId)}/why?dial=${dial}`)
    if (res.status === 404) return null
    if (!res.ok) throw new Error('why_failed')
    return res.json() as Promise<WhyPayload>
  }
  await delay(80)
  return stubWhy(launchId, dial)
}