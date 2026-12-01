/** Forge `/v1/public/*` JSON shapes (see infra/docs/PIPELINE_PUBLIC_API.md). */

export interface PublicLaunchItem {
  launch_id: string
  name: string
  name_translations?: Record<string, string>
  maker: string
  launch_type: string
  summary: string
  summary_translations?: Record<string, string>
  first_seen_at: string
  score?: number
  status: string
  display_ready: boolean
  ai_provenance?: {
    html_markers?: Record<string, { 'data-tongues-ai-origin'?: string }>
  }
}

export interface PublicTodayResponse {
  as_of: string
  language: string
  items: PublicLaunchItem[]
  total: number
  truncated: boolean
}

export interface PublicSearchResponse {
  query: string
  language: string
  items: PublicLaunchItem[]
  total: number
  limit: number
  offset: number
}