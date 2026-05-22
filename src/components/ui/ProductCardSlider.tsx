import * as React from 'react'
import { Link } from '@tanstack/react-router'

import { galleryCategorySectionId } from '../../constants/galleryCategories'
import { cn } from '../../lib/utils'
import { Button } from './Button'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

export type ProductCardSliderProps = {
  category: string
  images: string[]
  onImageClick?: (index: number) => void
  emptyText?: string
}

const ALT_TEXT = 'Изделие'

export function ProductCardSlider({ images, category, onImageClick, emptyText }: ProductCardSliderProps) {
  const n = images.length
  const imagesKey = React.useMemo(() => images.join('\0'), [images])

  const [photoIndex, setPhotoIndex] = React.useState(0)
  const [slideOffset, setSlideOffset] = React.useState(0)
  const [isSliding, setIsSliding] = React.useState(false)
  const slidePrepTokenRef = React.useRef(0)
  const preloadRef = React.useRef<Map<string, Promise<void>>>(new Map())

  React.useEffect(() => {
    setPhotoIndex(0)
    setSlideOffset(0)
    setIsSliding(false)
  }, [category, imagesKey])

  const preload = React.useCallback((url: string) => {
    const existing = preloadRef.current.get(url)
    if (existing) return existing

    const p = new Promise<void>((resolve) => {
      try {
        const img = new Image()
        img.decoding = 'async'
        img.src = url
        const anyImg = img as HTMLImageElement & { decode?: () => Promise<void> }
        if (typeof anyImg.decode === 'function') {
          void anyImg.decode().then(() => resolve(), () => resolve())
        } else {
          if (img.complete) resolve()
          else img.onload = () => resolve()
          img.onerror = () => resolve()
        }
      } catch {
        resolve()
      }
    })

    preloadRef.current.set(url, p)
    return p
  }, [])

  const safeIndex = Math.min(photoIndex, Math.max(0, n - 1))
  const currentUrl = n > 0 ? images[safeIndex] : ''
  const prevIndex = n <= 1 ? safeIndex : (safeIndex - 1 + n) % n
  const nextIndex = n <= 1 ? safeIndex : (safeIndex + 1) % n
  const prevUrl = n > 0 ? images[prevIndex] : ''
  const nextUrl = n > 0 ? images[nextIndex] : ''

  React.useEffect(() => {
    if (n <= 1) return
    if (!currentUrl) return
    const urls = [prevUrl, currentUrl, nextUrl].filter(Boolean) as string[]
    for (const url of urls) preload(url)
  }, [n, currentUrl, prevUrl, nextUrl, preload])

  const beginSlide = (dir: -1 | 1) => {
    if (n <= 1 || isSliding) return

    const token = ++slidePrepTokenRef.current
    const targetUrl = dir === 1 ? nextUrl : prevUrl

    const start = () => {
      if (slidePrepTokenRef.current !== token) return
      setIsSliding(true)
      setSlideOffset(dir)
    }

    if (!targetUrl) {
      start()
      return
    }

    const timeoutMs = 150
    const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs))
    const decode = preload(targetUrl)

    void Promise.race([decode, timeout]).then(() => start())
  }

  const slidePct = 100 / 3
  const translatePct = -(slidePct * (1 + slideOffset))

  return (
    <div className="flex h-full min-h-0 flex-col rounded-md border border-border-main bg-bg-section p-m shadow-card">
      <div className="relative aspect-[4/3] w-full max-h-[min(150px,44vw)] shrink-0 overflow-hidden rounded-md min-[400px]:max-h-[min(175px,48vw)] min-[540px]:aspect-square min-[540px]:max-h-none">
        {n === 0 ? (
          <div className="flex h-full w-full items-center justify-center rounded-md border border-border-main bg-disabled px-m text-center">
            <p className="text-caption text-text-muted">{emptyText ?? 'Пока нет работ'}</p>
          </div>
        ) : n === 1 ? (
          <button
            type="button"
            className="block h-full w-full min-w-0"
            onClick={() => onImageClick?.(0)}
            aria-label="Открыть карточку"
          >
            <img
              src={images[0]}
              alt={ALT_TEXT}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </button>
        ) : (
          <>
            <button
              type="button"
              className="block h-full w-full min-w-0"
              onClick={() => onImageClick?.(safeIndex)}
              aria-label="Открыть карточку"
            >
              <div className="relative h-full w-full overflow-hidden rounded-md bg-disabled">
                <div
                  className={cn(
                    'flex h-full w-[300%] transform-gpu will-change-transform transition-transform ease-in-out',
                    isSliding ? 'duration-300' : 'duration-0',
                  )}
                  style={{ transform: `translate3d(${translatePct}%, 0, 0)` }}
                  onTransitionEnd={(e) => {
                    if (!isSliding) return
                    if (e.propertyName !== 'transform') return
                    const dir = slideOffset
                    setIsSliding(false)
                    setSlideOffset(0)
                    setPhotoIndex((i) => (i + dir + n) % n)
                  }}
                >
                  <div className="h-full w-1/3 shrink-0">
                    <img
                      src={prevUrl || currentUrl}
                      alt={ALT_TEXT}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  </div>
                  <div className="h-full w-1/3 shrink-0">
                    <img
                      src={currentUrl}
                      alt={ALT_TEXT}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="h-full w-1/3 shrink-0">
                    <img
                      src={nextUrl || currentUrl}
                      alt={ALT_TEXT}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  </div>
                </div>
              </div>
            </button>

            <Button
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                ;(e.currentTarget as HTMLButtonElement | null)?.blur?.()
                beginSlide(-1)
              }}
              className="absolute top-1/2 left-xs z-10 -translate-y-1/2 rounded-sm bg-bg-section/70 p-xs hover:bg-bg-section/90"
              aria-label="Предыдущее изображение"
            >
              <ProductSliderArrowLeftIcon className="h-m w-m" />
            </Button>
            <Button
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                ;(e.currentTarget as HTMLButtonElement | null)?.blur?.()
                beginSlide(1)
              }}
              className="absolute top-1/2 right-xs z-10 -translate-y-1/2 rounded-sm bg-bg-section/70 p-xs hover:bg-bg-section/90"
              aria-label="Следующее изображение"
            >
              <ProductSliderArrowRightIcon className="h-m w-m" />
            </Button>
          </>
        )}
      </div>

      <div className="mt-sm flex min-h-0 flex-1 flex-col justify-end sm:mt-m">
        <Link
          to="/products"
          hash={galleryCategorySectionId(category)}
          className="text-caption font-semibold uppercase leading-tight text-text-main underline-offset-4 hover:underline"
        >
          {category}
        </Link>
      </div>
    </div>
  )
}
