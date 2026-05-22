import * as React from 'react'

import {
  materialPageCategoryDescription,
  materialPageCategoryHeading,
  type MaterialPageCategory,
} from '../../constants/materialCategories'
import { GALLERY_MOSAIC_LG_MIN_PX } from '../../lib/galleryLayout'
import { galleryCarouselControlClassName } from '../../lib/galleryCarouselButtonClass'
import type { WebsiteMaterial } from '../../lib/api'
import { Button } from './Button'
import { MaterialCard } from './MaterialCard'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type MaterialCategoryCarouselProps = {
  category: MaterialPageCategory
  materials: WebsiteMaterial[]
  fallbackImage: string
  onLearnMore: (material: WebsiteMaterial) => void
}

export function MaterialCategoryCarousel({
  category,
  materials,
  fallbackImage,
  onLearnMore,
}: MaterialCategoryCarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [visibleSlides, setVisibleSlides] = React.useState(2)

  React.useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.matchMedia(`(min-width: ${GALLERY_MOSAIC_LG_MIN_PX}px)`).matches) {
        setVisibleSlides(4)
        return
      }
      setVisibleSlides(2)
    }

    updateVisibleSlides()
    window.addEventListener('resize', updateVisibleSlides)
    return () => window.removeEventListener('resize', updateVisibleSlides)
  }, [])

  const maxIndex = React.useMemo(() => Math.max(0, materials.length - visibleSlides), [materials.length, visibleSlides])

  React.useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev))
  }

  const hasMaterials = materials.length > 0
  const heading = materialPageCategoryHeading(category)

  return (
    <div>
      <div className="flex flex-col gap-l sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-h3 font-semibold text-text-main">{heading}</h2>
          <p className="mt-s text-body text-text-muted">{materialPageCategoryDescription(category)}</p>
        </div>
        <div className="flex shrink-0 items-center gap-s self-end sm:self-start">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={!hasMaterials || currentIndex === 0}
            className={galleryCarouselControlClassName}
            aria-label="Назад"
          >
            <ProductSliderArrowLeftIcon className="w-m h-m" />
          </Button>
          <Button
            variant="ghost"
            onClick={goNext}
            disabled={!hasMaterials || currentIndex >= maxIndex}
            className={galleryCarouselControlClassName}
            aria-label="Вперед"
          >
            <ProductSliderArrowRightIcon className="w-m h-m" />
          </Button>
        </div>
      </div>

      {!hasMaterials ? (
        <div className="text-text-muted text-body py-l mt-l">Пока нет материалов в этой категории</div>
      ) : (
        <div className="relative mt-l">
          <div className="overflow-hidden px-m py-m -mx-m -my-m">
            <div
              className="flex items-stretch gap-m transition-transform duration-500 ease-in-out sm:gap-xl [--gallery-carousel-gap:var(--spacing-m)] sm:[--gallery-carousel-gap:var(--spacing-xl)] [--gallery-slide-width:calc(50%-var(--gallery-carousel-gap)/2)] lg:[--gallery-slide-width:calc(25%-var(--gallery-carousel-gap)*3/4)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (var(--gallery-slide-width) + var(--gallery-carousel-gap))))`,
              }}
            >
              {materials.map((m) => (
                <div
                  key={m.uuid}
                  className="flex h-auto min-h-0 shrink-0 self-stretch w-[var(--gallery-slide-width)]"
                >
                  <div className="flex h-full min-h-0 w-full flex-col">
                    <MaterialCard
                      image={m.url ?? fallbackImage}
                      category={m.type?.trim() || 'Материал'}
                      title={m.name}
                      onLearnMore={() => onLearnMore(m)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
