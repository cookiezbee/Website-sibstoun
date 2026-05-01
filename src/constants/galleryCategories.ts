export const GALLERY_CATEGORIES = [
  'СТОЛЕШНИЦЫ КУХОННЫЕ',
  'БАРНЫЕ СТОЙКИ',
  'СТОЛЕШНИЦЫ В ВАННУЮ',
  'ПОДОКОННИКИ',
  'СТОЛЫ',
  'ДУШЕВЫЕ ПОДДОНЫ',
  'МОЙКИ И РАКОВИНЫ',
  'СТОЙКИ РЕСЕПШН',
  'СТОЛЕШНИЦЫ ДЛЯ БАРОВ И РЕСТОРАНОВ',
  'СТОЛЕШНИЦЫ ДЛЯ САНУЗЛОВ',
  'ПРОЧЕЕ',
] as const

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]

