import type { HomeStripItem, LaunchRecord, WhyPayload } from './types'

const now = Date.now()

export const stubLaunches: LaunchRecord[] = [
  {
    id: 'lumi',
    title: 'Lumi: open-source video agent',
    sourceLanguage: 'Korean',
    category: 'Video',
    sourceName: 'Lumi Labs',
    sourceType: 'company blog',
    sourceUrl: 'https://example.com/lumi',
    firstSeenAt: new Date(now - 2 * 3600_000).toISOString(),
    languageCount: 4,
    snippet: 'Open agent that plans shots and cuts from a text brief, with a public demo repo.',
    translationState: 'ready',
    claimNotShown: '2x faster',
    judgeReason: 'Open code and demo; covered by 4 sources in 4 languages',
    matchSummary: "Matches 'video agent' in the title and category",
  },
  {
    id: 'kaze',
    title: 'Kaze: AI video dubbing agent',
    sourceLanguage: 'Japanese',
    category: 'Video',
    sourceName: 'Kaze',
    sourceType: 'company site',
    sourceUrl: 'https://example.com/kaze',
    firstSeenAt: new Date(now - 6 * 3600_000).toISOString(),
    languageCount: 3,
    snippet: 'Dubs video while keeping the speaker’s voice.',
    translationState: 'ready',
    judgeReason: 'Strong title match; working public demo',
    matchSummary: "Matches 'video agent' in snippet",
  },
  {
    id: 'cine',
    title: 'Ciné: editing agent for creators',
    sourceLanguage: 'French',
    category: 'Video',
    sourceName: 'Ciné',
    sourceType: 'product page',
    sourceUrl: 'https://example.com/cine',
    firstSeenAt: new Date(now - 3 * 86400_000).toISOString(),
    languageCount: 2,
    snippet: 'Agent trims social clips from long-form recordings.',
    translationState: 'ready',
    matchSummary: 'Related category match',
  },
]

export const stubHomeStrip: HomeStripItem[] = [
  {
    id: 'lumi',
    title: 'Lumi: open-source video agent',
    firstSeenLabel: '2 h ago',
    sourceLanguage: 'Korean',
    category: 'Video',
  },
  {
    id: 'kiri',
    title: 'Kiri: code review agent',
    firstSeenLabel: '5 h ago',
    sourceLanguage: 'Japanese',
    category: 'Coding',
  },
  {
    id: 'atlas',
    title: 'Atlas-7B: open speech model',
    firstSeenLabel: '9 h ago',
    sourceLanguage: 'Chinese',
    category: 'Models',
  },
]

export function stubWhy(launchId: string, dial: WhyPayload['dial']): WhyPayload | null {
  const launch = stubLaunches.find((l) => l.id === launchId)
  if (!launch) return null
  const bullets = [
    `First seen recently, in ${launch.sourceLanguage}`,
    launch.matchSummary ?? 'Matches your search terms',
    launch.judgeReason,
    `Your dial: ${dial.charAt(0).toUpperCase() + dial.slice(1)}`,
  ].filter(Boolean) as string[]
  return {
    launchId,
    bullets,
    dial,
    claimNotShown: launch.claimNotShown,
  }
}