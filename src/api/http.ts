/** Build-time API config. Never log bearer values. */
export function apiBase(): string {
  return (import.meta.env.VITE_TONGUES_API_URL ?? '').replace(/\/$/, '')
}

/** BCP-47 UI language for `/v1/public/*` (default en). */
export function uiLang(): string {
  const lang = import.meta.env.VITE_TONGUES_UI_LANG
  return typeof lang === 'string' && lang.length > 0 ? lang : 'en'
}

export function useLiveApi(): boolean {
  return Boolean(apiBase())
}

export function authHeaders(): HeadersInit {
  const token = import.meta.env.VITE_TONGUES_API_BEARER
  if (typeof token === 'string' && token.length > 0) {
    return { Authorization: `Bearer ${token}` }
  }
  return {}
}

export async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  const base = apiBase()
  const url = path.startsWith('http')
    ? path
    : `${base}${path.startsWith('/') ? path : `/${path}`}`
  const headers = new Headers(init?.headers)
  for (const [k, v] of Object.entries(authHeaders())) {
    if (!headers.has(k)) headers.set(k, String(v))
  }
  return fetch(url, { ...init, headers })
}