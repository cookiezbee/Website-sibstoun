import * as React from 'react'

import { galleryCarouselControlClassName } from '../../lib/galleryCarouselButtonClass'
import { cn } from '../../lib/utils'
import { Button } from './Button'
import { CloseIcon } from './icons/CloseIcon'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type ImageLightboxSlide = {
  url: string
  alt: string
}

export type ImageLightboxProps = {
  open: boolean
  onClose: () => void
  slides: ImageLightboxSlide[]
  initialIndex: number
  allowNavigate?: boolean
  showCaption?: boolean
}

const safePadT =
  'pt-[max(var(--spacing-m),env(safe-area-inset-top,0px))]' as const
const safePadX =
  'pl-[max(var(--spacing-m),env(safe-area-inset-left,0px))] pr-[max(var(--spacing-m),env(safe-area-inset-right,0px))]' as const
const safePadB =
  'pb-[max(var(--spacing-m),env(safe-area-inset-bottom,0px))]' as const

export function ImageLightbox({
  open,
  onClose,
  slides,
  initialIndex,
  allowNavigate = true,
  showCaption = true,
}: ImageLightboxProps) {
  const [index, setIndex] = React.useState(0)
  const imageRef = React.useRef<HTMLImageElement | null>(null)

  React.useEffect(() => {
    if (!open) return
    const clamped = Math.min(Math.max(0, initialIndex), Math.max(0, slides.length - 1))
    setIndex(clamped)
  }, [open, initialIndex, slides])

  const goPrev = React.useCallback(() => {
    setIndex((i) => (slides.length <= 1 ? i : (i - 1 + slides.length) % slides.length))
  }, [slides.length])

  const goNext = React.useCallback(() => {
    setIndex((i) => (slides.length <= 1 ? i : (i + 1) % slides.length))
  }, [slides.length])

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (!allowNavigate) return
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, allowNavigate, goPrev, goNext])

  React.useEffect(() => {
    if (!open) return

    const { body, documentElement } = document
    const prevOverflow = body.style.overflow
    const prevPaddingRight = body.style.paddingRight

    const scrollbarWidth = window.innerWidth - documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPaddingRight
    }
  }, [open])

  if (!open || slides.length === 0) return null

  const safeIndex = Math.min(index, slides.length - 1)
  const slide = slides[safeIndex]
  const canLoop = allowNavigate && slides.length > 1

  const imgMaxH = showCaption ? 'min(72dvh,calc(100dvh - 15rem))' : 'min(82dvh,calc(100dvh - 9rem))'

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex flex-col bg-black/70',
        safePadX,
      )}
      onMouseDown={(e) => {
        const target = e.target
        if (!(target instanceof Node)) return

        if (target instanceof Element && target.closest('button')) return

        const img = imageRef.current
        if (img && img.contains(target)) return

        onClose()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className={cn('flex shrink-0 justify-end', safePadT)}>
        <Button
          variant="ghost"
          type="button"
          onClick={onClose}
          className={cn(
            galleryCarouselControlClassName,
            'relative z-10 !text-[0] leading-none',
          )}
          aria-label="Закрыть"
        >
          <CloseIcon className="h-m w-m shrink-0" aria-hidden />
        </Button>
      </div>

      <div
        className={cn(
          'grid min-h-0 w-full flex-1 items-center gap-[var(--lightbox-side-nav-gap)]',
          canLoop ? 'grid-cols-[auto_minmax(0,1fr)_auto]' : 'grid-cols-1',
          safePadB,
        )}
      >
        {canLoop ? (
          <div className="flex min-h-0 items-center justify-center self-stretch">
            <Button
              variant="ghost"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className={cn(galleryCarouselControlClassName, 'shrink-0 !text-[0] leading-none')}
              aria-label="Предыдущее фото"
            >
              <ProductSliderArrowLeftIcon className="h-m w-m shrink-0" />
            </Button>
          </div>
        ) : null}

        <div
          className={cn(
            'flex min-h-0 min-w-0 flex-col items-center justify-center px-m',
            !canLoop && 'col-start-1 row-start-1',
          )}
        >
          <div className="flex max-h-full w-full max-w-[min(100%,1180px)] items-center justify-center">
            <img
              ref={imageRef}
              src={slide.url}
              alt={slide.alt}
              className="block h-auto w-auto max-w-full object-contain"
              style={{ maxHeight: imgMaxH }}
              loading="eager"
            />
          </div>

          {showCaption ? (
            <div className="mt-m w-full max-w-[min(calc(100vw-2rem),1180px)] shrink-0 rounded-md border border-border-main bg-bg-section px-l py-m text-center shadow-card">
              <p className="text-body font-medium text-text-main line-clamp-2">{slide.alt}</p>
            </div>
          ) : null}
        </div>

        {canLoop ? (
          <div className="flex min-h-0 items-center justify-center self-stretch">
            <Button
              variant="ghost"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className={cn(galleryCarouselControlClassName, 'shrink-0 !text-[0] leading-none')}
              aria-label="Следующее фото"
            >
              <ProductSliderArrowRightIcon className="h-m w-m shrink-0" />
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
