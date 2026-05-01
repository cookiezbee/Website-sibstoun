import * as React from 'react'

import type { GalleryImage } from '../../lib/api'
import { toSentenceCase } from '../../lib/text'
import { Button } from './Button'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type GalleryCategoryCarouselProps = {
  category: string
  images: GalleryImage[]
  onImageClick: (image: GalleryImage) => void
}

export function GalleryCategoryCarousel({
  category,
  images,
  onImageClick,
}: GalleryCategoryCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(false)

  const updateScrollState = React.useCallback(() => {
    const el = containerRef.current
    if (!el) return

    // Use a small epsilon to avoid off-by-one due to subpixel rounding.
    const epsilon = 2
    const maxScrollLeft = el.scrollWidth - el.clientWidth
    const hasOverflow = maxScrollLeft > epsilon

    if (!hasOverflow) {
      setCanScrollLeft(false)
      setCanScrollRight(false)
      return
    }

    setCanScrollLeft(el.scrollLeft > epsilon)
    setCanScrollRight(el.scrollLeft < maxScrollLeft - epsilon)
  }, [])

  const scrollByOneCard = (direction: -1 | 1) => {
    const container = containerRef.current
    if (!container) return

    const firstCard = container.querySelector('[data-gallery-card="1"]') as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 16 : 320
    container.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  React.useEffect(() => {
    updateScrollState()
  }, [images.length, updateScrollState])

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const onScroll = () => updateScrollState()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [updateScrollState])

  return (
    <div>
      <div className="flex items-center justify-between gap-m">
        <h2 className="text-h3 font-semibold text-text-main">{toSentenceCase(category)}</h2>
        <div className="flex items-center gap-s">
          <Button
            variant="ghost"
            onClick={() => scrollByOneCard(-1)}
            disabled={!canScrollLeft}
            className="border border-border-main rounded-md !p-m disabled:border-disabled disabled:text-text-disabled"
            aria-label="Назад"
          >
            <ProductSliderArrowLeftIcon className="w-m h-m" />
          </Button>
          <Button
            variant="ghost"
            onClick={() => scrollByOneCard(1)}
            disabled={!canScrollRight}
            className="border border-border-main rounded-md !p-m disabled:border-disabled disabled:text-text-disabled"
            aria-label="Вперед"
          >
            <ProductSliderArrowRightIcon className="w-m h-m" />
          </Button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="mt-l flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory"
      >
        {images.map((img, idx) => (
          <button
            key={img.uuid}
            type="button"
            data-gallery-card={idx === 0 ? '1' : undefined}
            className="snap-start shrink-0 w-[calc((100%-3*16px)/4)] min-w-[220px] max-w-[320px] rounded-md overflow-hidden bg-bg-section border border-border-main hover:shadow-card transition-shadow"
            onClick={() => onImageClick(img)}
            aria-label={img.name || 'Открыть изображение'}
          >
            <div className="aspect-[4/3] w-full bg-disabled">
              <img
                src={img.url}
                alt={img.name || category}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-m">
              <p className="text-body font-medium text-text-main line-clamp-2">
                {img.name || 'Без названия'}
              </p>
            </div>
          </button>
        ))}
        {images.length === 0 ? (
          <div className="text-text-muted text-body py-l">Пока нет фото</div>
        ) : null}
      </div>
    </div>
  )
}

