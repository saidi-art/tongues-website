import type { DialPosition, HomeLanguageCount, HomeStripItem, LaunchRecord, SearchResponse, WhyPayload } from './types'
import { stubHomeStrip, stubLaunches, stubWhy } from './stub-data'

const API_BASE = import.meta.env.VITE_TONGUES_API_URL ?? ''
const USE_LIVE = Boolean(API_BASE)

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
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/search?q=${encodeURIComponent(query)}&dial=${dial}`)
      if (res.ok) return (await res.json()) as SearchResponse
    } catch {
      // API unreachable or erroring: fall back to the demo data below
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
    languageCount: 1,
    results: reorder(filtered, dial),
    updatedMinutesAgo: 4,
  }
}

const EN_ONLY_LANGUAGES: HomeLanguageCount[] = [{ code: 'en', label: 'English', count: 0 }]

function parseHomeLanguages(body: unknown): HomeLanguageCount[] {
  if (!Array.isArray(body) || body.length === 0) return EN_ONLY_LANGUAGES
  if (typeof body[0] === 'string') {
    return body.map((code) => ({
      code,
      label: code === 'en' ? 'English' : code,
      count: 0,
    }))
  }
  return body as HomeLanguageCount[]
}

export async function getHomeLanguages(): Promise<HomeLanguageCount[]> {
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/home/languages`)
      if (res.ok) return parseHomeLanguages(await res.json())
    } catch {
      // fall back below
    }
  }
  return EN_ONLY_LANGUAGES
}

export async function getHomeStrip(): Promise<HomeStripItem[]> {
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/home/strip`)
      if (res.ok) return (await res.json()) as HomeStripItem[]
    } catch {
      // fall back to the demo data below
    }
  }
  await delay(120)
  return stubHomeStrip
}

export async function getWeekLaunches(): Promise<HomeStripItem[]> {
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/home/strip?limit=40&days=7`)
      if (res.ok) return (await res.json()) as HomeStripItem[]
    } catch {
      // fall through to the empty state
    }
  }
  return []
}

export async function getLaunch(id: string): Promise<LaunchRecord | null> {
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/launches/${encodeURIComponent(id)}`)
      if (res.status === 404) return null
      if (res.ok) return (await res.json()) as LaunchRecord
    } catch {
      // fall back to the demo data below
    }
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
    languageCount: 1,
    snippet: 'Stub launch detail for Phase 1 shell.',
    translationState: 'ready',
  }
}

export async function getWhy(launchId: string, dial: DialPosition): Promise<WhyPayload | null> {
  if (USE_LIVE) {
    try {
      const res = await fetch(`${API_BASE}/v1/launches/${encodeURIComponent(launchId)}/why?dial=${dial}`)
      if (res.status === 404) return null
      if (res.ok) return (await res.json()) as WhyPayload
    } catch {
      // fall back to the demo data below
    }
  }
  await delay(80)
  return stubWhy(launchId, dial)
}
