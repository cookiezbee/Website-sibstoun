export function getWebsiteCompanyUuid(): string {
  const uuid = (import.meta as any).env?.VITE_WEBSITE_COMPANY_UUID as string | undefined

  if (!uuid || !uuid.trim()) {
    throw new Error('VITE_WEBSITE_COMPANY_UUID is not set')
  }

  return uuid.trim()
}

export function getCalculatorAppUrl(): string | null {
  const url = (import.meta as any).env?.VITE_CALCULATOR_URL as string | undefined
  const trimmed = url?.trim()
  return trimmed ? trimmed : null
}