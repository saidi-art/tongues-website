import type { DialPosition, HomeStripItem, LaunchRecord, SearchResponse, WhyPayload } from './types'
import { stubHomeStrip, stubLaunches, stubWhy } from './stub-data'
import { apiFetch, uiLang, useLiveApi } from './http'
import type { PublicLaunchItem, PublicSearchResponse, PublicTodayResponse } from './public-types'
import { publicItemToHomeStripItem, publicItemToLaunchRecord } from './mappers'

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
    const lang = uiLang()
    const q = query.trim()
    if (q.length < 2) {
      return { query: q, dial, total: 0, languageCount: 1, results: [] }
    }
    const params = new URLSearchParams({ q, lang, limit: '20', offset: '0' })
    const res = await apiFetch(`/v1/public/search?${params}`)
    if (!res.ok) throw new Error('search_failed')
    const body = (await res.json()) as PublicSearchResponse
    const results = body.items.map((item) => publicItemToLaunchRecord(item, lang))
    return {
      query: body.query,
      dial,
      total: body.total,
      languageCount: 7,
      results: reorder(results, dial),
    }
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

/** Home “New today” strip — Forge `GET /v1/public/launches/today`. */
export async function getHomeStrip(): Promise<HomeStripItem[]> {
  if (useLiveApi()) {
    const lang = uiLang()
    const res = await apiFetch(`/v1/public/launches/today?lang=${encodeURIComponent(lang)}&limit=20`)
    if (!res.ok) throw new Error('home_failed')
    const body = (await res.json()) as PublicTodayResponse
    return body.items.map((item) => publicItemToHomeStripItem(item, lang))
  }
  await delay(120)
  return stubHomeStrip
}

export async function getLaunch(id: string): Promise<LaunchRecord | null> {
  if (useLiveApi()) {
    const res = await apiFetch(`/v1/public/launches/${encodeURIComponent(id)}?lang=${encodeURIComponent(uiLang())}`)
    if (res.status === 404) return null
    if (!res.ok) throw new Error('launch_failed')
    const item = (await res.json()) as PublicLaunchItem
    return publicItemToLaunchRecord(item, uiLang())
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
    const res = await apiFetch(
      `/v1/public/launches/${encodeURIComponent(launchId)}/why?dial=${dial}&lang=${encodeURIComponent(uiLang())}`,
    )
    if (res.status === 404) return null
    if (!res.ok) throw new Error('why_failed')
    return res.json() as Promise<WhyPayload>
  }
  await delay(80)
  return stubWhy(launchId, dial)
}