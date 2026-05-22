import { resolveGallerySectionCategory } from '../constants/galleryCategories'
import type { PublicGalleryOrder, PublicGalleryPhoto } from './api'

export function pickOrderPhotosForGallerySection(
  order: PublicGalleryOrder,
  sectionCategory: string,
): PublicGalleryPhoto[] {
  const resolved = resolveGallerySectionCategory(sectionCategory)
  const inSection = order.photos.filter(
    (p) => resolveGallerySectionCategory(p.category ?? null) === resolved,
  )
  const rest = order.photos.filter((p) => !inSection.includes(p))
  return [...inSection, ...rest]
}
