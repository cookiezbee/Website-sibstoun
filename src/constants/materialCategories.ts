export const MATERIAL_PAGE_CATEGORIES = ['КВАРЦЕВЫЙ АГЛОМЕРАТ', 'АКРИЛОВЫЙ КАМЕНЬ', 'HPL-ПЛАСТИК'] as const

export type MaterialPageCategory = (typeof MATERIAL_PAGE_CATEGORIES)[number]

export const MATERIAL_PAGE_CATEGORY_DESCRIPTIONS: Record<MaterialPageCategory, string> = {
  'КВАРЦЕВЫЙ АГЛОМЕРАТ':
    'Плотные кварцевые плиты: устойчивость к царапинам, перепадам температуры и бытовой химии для кухни и ванной.',
  'АКРИЛОВЫЙ КАМЕНЬ':
    'Бесшовная интеграция моек и фартуков, мягкие радиусы и гигиеничная матовая или глянцевая поверхность.',
  'HPL-ПЛАСТИК':
    'Декоративные компакт-плиты для столешниц и мебельных фасадов: широкий выбор декоров и предсказуемый уход.',
}

export const MATERIAL_PAGE_CATEGORY_HEADINGS: Record<MaterialPageCategory, string> = {
  'КВАРЦЕВЫЙ АГЛОМЕРАТ': 'Кварцевый агломерат',
  'АКРИЛОВЫЙ КАМЕНЬ': 'Акриловый камень',
  'HPL-ПЛАСТИК': 'HPL-пластик',
}

export function materialPageCategoryDescription(category: MaterialPageCategory): string {
  return MATERIAL_PAGE_CATEGORY_DESCRIPTIONS[category]
}

export function materialPageCategoryHeading(category: MaterialPageCategory): string {
  return MATERIAL_PAGE_CATEGORY_HEADINGS[category]
}

export function resolveMaterialPageCategory(type: string | null | undefined): MaterialPageCategory | null {
  const raw = type?.trim()
  if (!raw) return null
  const n = raw.toLowerCase()
  if (n.includes('кварц') || n.includes('quartz')) return 'КВАРЦЕВЫЙ АГЛОМЕРАТ'
  if (n.includes('акрил') || n.includes('acrylic')) return 'АКРИЛОВЫЙ КАМЕНЬ'
  if (n.includes('hpl')) return 'HPL-ПЛАСТИК'
  return null
}
