export type DialPosition = 'fresh' | 'balanced' | 'established'

export type TranslationState =
  | 'ready'
  | 'pending'
  | 'failed'
  | 'low_confidence'
  | 'source_offline'

export type LaunchCategory =
  | 'Video'
  | 'Agents'
  | 'Audio'
  | 'Models'
  | 'Design'
  | 'Coding'
  | 'Productivity'
  | 'Image'

export interface LaunchSource {
  name: string
  type: string
  url: string
}

export interface LaunchRecord {
  id: string
  title: string
  titleOriginal?: string
  sourceLanguage: string
  category: LaunchCategory
  sourceName: string
  sourceType: string
  sourceUrl: string
  sources?: LaunchSource[]
  firstSeenAt: string
  languageCount: number
  snippet: string
  translationState: TranslationState
  claimNotShown?: string
  judgeReason?: string
  matchSummary?: string
}

export interface WhyPayload {
  launchId: string
  bullets: string[]
  dial: DialPosition
  claimNotShown?: string
}

export interface HomeStripItem {
  id: string
  title: string
  originalTitle?: string
  firstSeenLabel: string
  sourceLanguage: string
  category: LaunchCategory
  launchType?: string
  snippet?: string
}

export interface HomeLanguageCount {
  code: string
  label: string
  count: number
}

export interface SearchResponse {
  query: string
  dial: DialPosition
  total: number
  languageCount: number
  results: LaunchRecord[]
  updatedMinutesAgo?: number
}