import * as React from 'react'
import { Link } from '@tanstack/react-router'

import { galleryCategorySectionId, galleryCategoryShortDescription } from '../../constants/galleryCategories'
import type { PublicGalleryOrder, PublicGalleryPhoto } from '../../lib/api'
import { GALLERY_MOSAIC_LG_MIN_PX } from '../../lib/galleryLayout'
import { galleryCarouselControlClassName } from '../../lib/galleryCarouselButtonClass'
import { toSentenceCase } from '../../lib/text'
import { Button } from './Button'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type GalleryCarouselCard = {
  reactKey: string
  sectionCategory: string
  order: PublicGalleryOrder
  photosInSection: PublicGalleryPhoto[]
  coverPhoto: PublicGalleryPhoto
  title: string
}

export type GalleryCategoryCarouselProps = {
  category: string
  cards: GalleryCarouselCard[]
  onCardClick: (card: GalleryCarouselCard) => void
}

export function GalleryCategoryCarousel({ category, cards, onCardClick }: GalleryCategoryCarouselProps) {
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

  const maxIndex = React.useMemo(() => {
    return Math.max(0, cards.length - visibleSlides)
  }, [cards.length, visibleSlides])

  React.useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev))
  }

  const hasCards = cards.length > 0

  return (
    <div>
      <div className="flex flex-col gap-l sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-h3 font-semibold text-text-main">
            <Link
              to="/products"
              hash={galleryCategorySectionId(category)}
              className="text-inherit no-underline underline-offset-4 hover:underline"
            >
              {toSentenceCase(category)}
            </Link>
          </h2>
          <p className="mt-s text-body text-text-muted">{galleryCategoryShortDescription(category)}</p>
        </div>
        <div className="flex shrink-0 items-center gap-s self-end sm:self-start">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={!hasCards || currentIndex === 0}
            className={galleryCarouselControlClassName}
            aria-label="Назад"
          >
            <ProductSliderArrowLeftIcon className="w-m h-m" />
          </Button>
          <Button
            variant="ghost"
            onClick={goNext}
            disabled={!hasCards || currentIndex >= maxIndex}
            className={galleryCarouselControlClassName}
            aria-label="Вперед"
          >
            <ProductSliderArrowRightIcon className="w-m h-m" />
          </Button>
        </div>
      </div>

      {!hasCards ? (
        <div className="text-text-muted text-body py-l mt-l">Пока нет работ в этой категории</div>
      ) : (
        <div className="relative mt-l">
          <div className="overflow-hidden px-m py-m -mx-m -my-m">
            <div
              className="flex items-stretch gap-m transition-transform duration-500 ease-in-out sm:gap-xl [--gallery-carousel-gap:var(--spacing-m)] sm:[--gallery-carousel-gap:var(--spacing-xl)] [--gallery-slide-width:calc(50%-var(--gallery-carousel-gap)/2)] lg:[--gallery-slide-width:calc(25%-var(--gallery-carousel-gap)*3/4)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (var(--gallery-slide-width) + var(--gallery-carousel-gap))))`,
              }}
            >
              {cards.map((card) => (
                <div
                  key={card.reactKey}
                  className="flex h-auto min-h-0 shrink-0 self-stretch w-[var(--gallery-slide-width)]"
                >
                  <button
                    type="button"
                    className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-md border border-border-main bg-bg-section text-left transition-shadow hover:shadow-card"
                    onClick={() => onCardClick(card)}
                    aria-label={card.title}
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-disabled">
                      <img
                        src={card.coverPhoto.url}
                        alt={card.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col justify-end p-m">
                      <p className="line-clamp-2 text-caption font-medium text-text-main">
                        {card.title}
                      </p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
