export function toSentenceCase(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) return trimmed
  const lower = trimmed.toLocaleLowerCase('ru-RU')
  return lower.charAt(0).toLocaleUpperCase('ru-RU') + lower.slice(1)
}

