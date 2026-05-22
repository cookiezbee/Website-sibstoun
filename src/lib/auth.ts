export type JwtScopes = Record<string, Record<string, string[]>>

export type JwtPayload = {
  sub?: string
  exp?: number
  platform_admin?: boolean
  scopes?: JwtScopes
}

function base64UrlDecode(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/')
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4))
  return atob(normalized + padding)
}

export function parseJwt(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split('.')
    if (!payload) return null
    return JSON.parse(base64UrlDecode(payload)) as JwtPayload
  } catch {
    return null
  }
}

export function isJwtExpired(token: string): boolean {
  const payload = parseJwt(token)
  if (!payload) return true
  if (payload.exp == null) return false
  const nowSec = Math.floor(Date.now() / 1000)
  return nowSec >= payload.exp
}

function companyOfficeMap(token: string, companyUuid: string): Record<string, string[]> | null {
  if (isJwtExpired(token)) return null
  const payload = parseJwt(token)
  if (!payload) return null
  return payload.scopes?.[companyUuid] ?? null
}

export function tokenHasWebsiteManageScope(token: string, companyUuid: string): boolean {
  if (isJwtExpired(token)) return false
  const payload = parseJwt(token)
  if (!payload) return false
  if (payload.platform_admin) return true

  const companyScopes = companyOfficeMap(token, companyUuid)
  if (!companyScopes) return false

  for (const officeUuid of Object.keys(companyScopes)) {
    const scopes = companyScopes[officeUuid] ?? []
    if (scopes.includes('website:manage')) return true
  }

  return false
}

export function tokenOfficeUuidsWithOrdersReadAll(token: string, companyUuid: string): string[] {
  const companyScopes = companyOfficeMap(token, companyUuid)
  if (!companyScopes) return []
  const payload = parseJwt(token)
  if (payload?.platform_admin) return Object.keys(companyScopes)

  const out: string[] = []
  for (const officeUuid of Object.keys(companyScopes)) {
    const scopes = companyScopes[officeUuid] ?? []
    if (scopes.includes('orders:read:all')) out.push(officeUuid)
  }
  return out
}

export function tokenHasOrdersUpdateForOffice(
  token: string,
  companyUuid: string,
  officeUuid: string,
): boolean {
  const companyScopes = companyOfficeMap(token, companyUuid)
  if (!companyScopes) return false
  const payload = parseJwt(token)
  if (payload?.platform_admin) return true
  const scopes = companyScopes[officeUuid] ?? []
  return scopes.includes('orders:update')
}

const ACCESS_TOKEN_KEY = 'sibstoun_access_token'

export const AUTH_CHANGED_EVENT = 'sibstoun-auth-changed'

function notifyAuthChanged(): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
}

export function getAccessToken(): string | null {
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY)
  } catch {
    return null
  }
}

export function getValidAccessToken(): string | null {
  const token = getAccessToken()
  if (!token) return null
  if (!isJwtExpired(token)) return token
  clearAccessToken()
  return null
}

export function setAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token)
  notifyAuthChanged()
}

export function clearAccessToken(): void {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
  } catch {
  }
  notifyAuthChanged()
}

