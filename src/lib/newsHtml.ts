/** Plain-text preview for news cards (description may contain HTML). */
export function htmlToPlainTextPreview(html: string, maxLen: number): string {
  const plain = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (plain.length <= maxLen) return plain
  return `${plain.slice(0, maxLen).trim()}…`
}

export function isRichTextEmpty(html: string): boolean {
  const plain = html.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ').trim()
  return plain.length === 0
}

export function formatNewsDateRu(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export function isVideoMediaUrl(url: string): boolean {
  const path = url.split('?')[0]?.toLowerCase() ?? ''
  return path.endsWith('.mp4') || path.endsWith('.webm')
}
