import { formatFirstSeen } from '../lib/formatFirstSeen'
import type { HomeStripItem, LaunchCategory, LaunchRecord, TranslationState } from './types'
import type { PublicLaunchItem } from './public-types'

const CATEGORY_ALIASES: Record<string, LaunchCategory> = {
  video: 'Video',
  agent: 'Agents',
  agents: 'Agents',
  audio: 'Audio',
  model: 'Models',
  models: 'Models',
  design: 'Design',
  coding: 'Coding',
  code: 'Coding',
  productivity: 'Productivity',
  image: 'Image',
}

function mapCategory(launchType: string): LaunchCategory {
  const key = launchType.trim().toLowerCase().replace(/^new\s+/, '')
  for (const [needle, cat] of Object.entries(CATEGORY_ALIASES)) {
    if (key.includes(needle)) return cat
  }
  return 'Models'
}

function pickLocalized(
  lang: string,
  primary: string,
  translations?: Record<string, string>,
): string {
  const exact = translations?.[lang]
  if (exact) return exact
  const base = lang.split('-')[0]
  const baseHit = translations && Object.entries(translations).find(([k]) => k.split('-')[0] === base)
  if (baseHit) return baseHit[1]
  return primary
}

function inferSourceLanguage(item: PublicLaunchItem): string {
  const keys = Object.keys(item.name_translations ?? {})
  if (keys.length === 0) return '—'
  return keys[0].toUpperCase()
}

function translationState(item: PublicLaunchItem): TranslationState {
  if (!item.display_ready) return 'pending'
  if (item.status !== 'active') return 'low_confidence'
  return 'ready'
}

export function publicItemToLaunchRecord(item: PublicLaunchItem, lang: string): LaunchRecord {
  const title = pickLocalized(lang, item.name, item.name_translations)
  const snippet = pickLocalized(lang, item.summary, item.summary_translations)
  const langCount = Math.max(1, Object.keys(item.name_translations ?? {}).length + 1)

  return {
    id: item.launch_id,
    title,
    titleOriginal: title !== item.name ? item.name : undefined,
    sourceLanguage: inferSourceLanguage(item),
    category: mapCategory(item.launch_type),
    sourceName: item.maker,
    sourceType: item.launch_type,
    sourceUrl: '#',
    firstSeenAt: item.first_seen_at,
    languageCount: langCount,
    snippet,
    translationState: translationState(item),
  }
}

export function publicItemToHomeStripItem(item: PublicLaunchItem, lang: string): HomeStripItem {
  const title = pickLocalized(lang, item.name, item.name_translations)
  return {
    id: item.launch_id,
    title,
    firstSeenLabel: formatFirstSeen(item.first_seen_at),
    sourceLanguage: inferSourceLanguage(item),
    category: mapCategory(item.launch_type),
  }
}