/** Разрешённый внутренний путь после входа (без open redirect и без петли на /login). */
export function safeLoginRedirect(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return '/'
  const pathOnly = path.split(/[?#]/)[0]
  if (pathOnly === '/login') return '/'
  return path
}

function searchToQuery(search: unknown): string {
  if (!search || typeof search !== 'object') return ''
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(search as Record<string, unknown>)) {
    if (v === undefined || v === null) continue
    if (Array.isArray(v)) {
      for (const item of v) p.append(k, String(item))
      continue
    }
    if (typeof v === 'object') continue
    p.set(k, String(v))
  }
  const s = p.toString()
  return s ? `?${s}` : ''
}

/** Текущий полный путь приложения для параметра ?redirect= */
export function pathFromRouterLocation(location: {
  pathname: string
  search: unknown
  hash?: string
}): string {
  const raw = `${location.pathname}${searchToQuery(location.search)}${location.hash ?? ''}`
  return safeLoginRedirect(raw)
}
