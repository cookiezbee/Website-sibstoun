export const PRODUCT_NAV_ITEMS = [
  {
    path: '/products' as const,
    label: 'ПРОДУКЦИЯ',
  },
  {
    path: '/products/sinks-trims' as const,
    label: 'МОЙКИ И КРОМКИ',
  },
] as const

export type ProductNavPath = (typeof PRODUCT_NAV_ITEMS)[number]['path']
