import type { ReactNode } from 'react'

import { cn } from '../../lib/utils'
import {
  GALLERY_CATEGORIES,
  GALLERY_CATEGORY_DESCRIPTIONS,
  galleryCategoryDisplayTitle,
  galleryCategorySectionId,
  type GalleryCategory,
} from '../../constants/galleryCategories'

const galleryProductCardGridClass = 'grid grid-cols-2 gap-m min-[540px]:gap-xl lg:grid-cols-4'

const productCategorySectionScrollMarginClass = 'scroll-mt-52'

function CategoryBody({ category }: { category: GalleryCategory }) {
  return (
    <>
      <h2 className="text-h2 font-bold text-text-main">{galleryCategoryDisplayTitle(category)}</h2>
      <div className="mt-m">
        {GALLERY_CATEGORY_DESCRIPTIONS[category].split('\n\n').map((paragraph, i) => (
          <p key={i} className="text-body leading-relaxed text-text-main [&:not(:first-child)]:mt-m">
            {paragraph}
          </p>
        ))}
      </div>
    </>
  )
}

function CategoryImagePlaceholder({ category, slot }: { category: GalleryCategory; slot: 1 | 2 }) {
  return (
    <div
      className="aspect-[4/3] w-full min-h-0 rounded-md border border-border-main bg-disabled min-[540px]:aspect-square min-[540px]:max-h-none"
      role="img"
      aria-label={`Заглушка ${slot}: ${galleryCategoryDisplayTitle(category)}`}
    />
  )
}

function CategoryRow({ category, leading }: { category: GalleryCategory; leading?: ReactNode }) {
  return (
    <>
      {leading}
      <div className={cn(leading && 'mt-xl', galleryProductCardGridClass, 'items-center')}>
        <div className="col-span-2 min-w-0 max-lg:pb-xl lg:pr-xxl">
          <CategoryBody category={category} />
        </div>
        <CategoryImagePlaceholder category={category} slot={1} />
        <CategoryImagePlaceholder category={category} slot={2} />
      </div>
    </>
  )
}

export function ProductCategoriesOverview() {
  const [firstCategory, ...restCategories] = GALLERY_CATEGORIES

  return (
    <div className="mt-xxl mb-xxl flex flex-1 flex-col gap-xxl">
      <section
        id={galleryCategorySectionId(firstCategory)}
        className={cn('w-full bg-bg-section py-xxl', productCategorySectionScrollMarginClass)}
      >
        <div className="mx-auto max-w-full px-xxl">
          <CategoryRow
            category={firstCategory}
            leading={
              <h1 className="text-center text-h1 font-bold text-text-main lg:text-left">Продукция</h1>
            }
          />
        </div>
      </section>

      {restCategories.map((category) => (
        <section
          key={category}
          id={galleryCategorySectionId(category)}
          className={cn('w-full bg-bg-section py-xxl', productCategorySectionScrollMarginClass)}
        >
          <div className="mx-auto max-w-full px-xxl">
            <CategoryRow category={category} />
          </div>
        </section>
      ))}
    </div>
  )
}
