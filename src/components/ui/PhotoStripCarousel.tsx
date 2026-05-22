import * as React from 'react'

import { GALLERY_MOSAIC_LG_MIN_PX } from '../../lib/galleryLayout'
import { galleryCarouselControlClassName } from '../../lib/galleryCarouselButtonClass'
import { Button } from './Button'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type PhotoStripCarouselSlide = {
  url: string
  alt: string
}

export type PhotoStripCarouselProps = {
  idPrefix: string
  slides: readonly PhotoStripCarouselSlide[]
  heading: React.ReactNode
  onSlideClick: (index: number) => void
}

export function PhotoStripCarousel({
  idPrefix,
  slides,
  heading,
  onSlideClick,
}: PhotoStripCarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [visibleSlides, setVisibleSlides] = React.useState(2)

  const slideCount = slides.length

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

  const maxIndex = React.useMemo(
    () => Math.max(0, slideCount - visibleSlides),
    [slideCount, visibleSlides],
  )

  React.useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev))
  }

  const hasSlides = slideCount > 0

  return (
    <div>
      <div className="flex flex-col gap-l sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">{heading}</div>
        <div className="flex shrink-0 items-center gap-s self-end sm:self-start">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={!hasSlides || currentIndex === 0}
            className={galleryCarouselControlClassName}
            aria-label="Назад"
          >
            <ProductSliderArrowLeftIcon className="h-m w-m" />
          </Button>
          <Button
            variant="ghost"
            onClick={goNext}
            disabled={!hasSlides || currentIndex >= maxIndex}
            className={galleryCarouselControlClassName}
            aria-label="Вперёд"
          >
            <ProductSliderArrowRightIcon className="h-m w-m" />
          </Button>
        </div>
      </div>

      {!hasSlides ? (
        <div className="mt-l py-l text-body text-text-muted">Нет изображений</div>
      ) : (
        <div className="relative mt-l">
          <div className="-mx-m -my-m overflow-hidden px-m py-m">
            <div
              className="flex items-stretch gap-m transition-transform duration-500 ease-in-out sm:gap-xl [--gallery-carousel-gap:var(--spacing-m)] sm:[--gallery-carousel-gap:var(--spacing-xl)] [--gallery-slide-width:calc(50%-var(--gallery-carousel-gap)/2)] lg:[--gallery-slide-width:calc(25%-var(--gallery-carousel-gap)*3/4)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (var(--gallery-slide-width) + var(--gallery-carousel-gap))))`,
              }}
            >
              {slides.map((slide, i) => (
                <div
                  key={`${idPrefix}-${i}`}
                  className="flex h-auto min-h-0 w-[var(--gallery-slide-width)] shrink-0 self-stretch"
                >
                  <button
                    type="button"
                    className="block h-full min-h-0 w-full overflow-hidden rounded-md border border-border-main bg-bg-section text-left transition-shadow hover:shadow-card"
                    onClick={() => onSlideClick(i)}
                    aria-label={`Фото ${i + 1}`}
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 bg-bg-section min-[540px]:aspect-square min-[540px]:max-h-none">
                      <img
                        src={slide.url}
                        alt={slide.alt}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                        draggable={false}
                      />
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
