import * as React from 'react'
import { Link } from '@tanstack/react-router'

import type { PublicGalleryOrder, PublicGalleryPhoto } from '../../lib/api'
import { pickOrderPhotosForGallerySection } from '../../lib/galleryOrderPhotos'
import { isRichTextEmpty } from '../../lib/newsHtml'
import { iconControlClassName, iconHitButtonClassName } from '../../lib/iconClasses'
import { modalDialogActionButtonClass, modalDialogMenuItemClass } from '../../lib/modalDialogButtons'
import { cn } from '../../lib/utils'
import { Button } from './Button'
import { DotsVerticalIcon } from './icons/DotsVerticalIcon'
import { CloseIcon } from './icons/CloseIcon'
import { ProductSliderArrowLeftIcon } from './icons/ProductSliderArrowLeftIcon'
import { ProductSliderArrowRightIcon } from './icons/ProductSliderArrowRightIcon'

type OrderPhotoSliderProps = {
  open: boolean
  title: string
  photos: PublicGalleryPhoto[]
  onPhotoClick: (photo: PublicGalleryPhoto) => void
}

const OrderPhotoSlider = React.memo(function OrderPhotoSlider({
  open,
  title,
  photos,
  onPhotoClick,
}: OrderPhotoSliderProps) {
  const [photoIndex, setPhotoIndex] = React.useState(0)
  const [slideOffset, setSlideOffset] = React.useState(0)
  const [isSliding, setIsSliding] = React.useState(false)
  const slidePrepTokenRef = React.useRef(0)
  const preloadRef = React.useRef<Map<string, Promise<void>>>(new Map())

  React.useEffect(() => {
    if (!open) return
    setPhotoIndex(0)
    setSlideOffset(0)
    setIsSliding(false)
  }, [open, photos])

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

  const imagesCount = photos.length || 1
  const safeIndex = Math.min(photoIndex, Math.max(0, photos.length - 1))
  const currentPhoto = photos[safeIndex]
  const prevIndex = imagesCount <= 1 ? safeIndex : (safeIndex - 1 + imagesCount) % imagesCount
  const nextIndex = imagesCount <= 1 ? safeIndex : (safeIndex + 1) % imagesCount
  const prevPhoto = photos[prevIndex]
  const nextPhoto = photos[nextIndex]

  React.useEffect(() => {
    if (!open) return
    if (!currentPhoto) return
    const urls = [prevPhoto?.url, currentPhoto?.url, nextPhoto?.url].filter(Boolean) as string[]
    for (const url of urls) preload(url)
  }, [open, currentPhoto?.url, prevPhoto?.url, nextPhoto?.url, preload])

  const beginSlide = (dir: -1 | 1) => {
    if (imagesCount <= 1 || isSliding) return

    const token = ++slidePrepTokenRef.current
    const targetUrl = dir === 1 ? nextPhoto?.url : prevPhoto?.url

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

  if (!open) return null

  return (
    <div className="relative w-full">
      {currentPhoto ? (
        <>
          <button
            type="button"
            onClick={() => onPhotoClick(currentPhoto)}
            className="block w-full overflow-hidden rounded-md border border-border-main bg-disabled shadow-card"
            aria-label={currentPhoto.name?.trim() || 'Открыть фото'}
          >
            <div className="relative aspect-[4/3] w-full max-h-[min(320px,46vh)] overflow-hidden rounded-md md:max-h-[min(400px,52vh)] lg:max-h-none">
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
                  setPhotoIndex((i) => (i + dir + imagesCount) % imagesCount)
                }}
              >
                <div className="h-full w-1/3 shrink-0">
                  <img
                    src={prevPhoto?.url ?? currentPhoto.url}
                    alt={prevPhoto?.name || title}
                    className="h-full w-full bg-disabled object-cover object-center"
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
                <div className="h-full w-1/3 shrink-0">
                  <img
                    src={currentPhoto.url}
                    alt={currentPhoto.name || title}
                    className="h-full w-full bg-disabled object-cover object-center"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
                <div className="h-full w-1/3 shrink-0">
                  <img
                    src={nextPhoto?.url ?? currentPhoto.url}
                    alt={nextPhoto?.name || title}
                    className="h-full w-full bg-disabled object-cover object-center"
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
              </div>
            </div>
          </button>

          {photos.length > 1 ? (
            <Button
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                ;(e.currentTarget as HTMLButtonElement | null)?.blur?.()
                beginSlide(-1)
              }}
              className="absolute top-1/2 left-xs z-10 -translate-y-1/2 p-xs bg-bg-section/70 hover:bg-bg-section/90 rounded-sm"
              aria-label="Предыдущее изображение"
            >
              <ProductSliderArrowLeftIcon className="w-m h-m" />
            </Button>
          ) : null}

          {photos.length > 1 ? (
            <Button
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                ;(e.currentTarget as HTMLButtonElement | null)?.blur?.()
                beginSlide(1)
              }}
              className="absolute top-1/2 right-xs z-10 -translate-y-1/2 p-xs bg-bg-section/70 hover:bg-bg-section/90 rounded-sm"
              aria-label="Следующее изображение"
            >
              <ProductSliderArrowRightIcon className="w-m h-m" />
            </Button>
          ) : null}
        </>
      ) : (
        <div className="aspect-[4/3] w-full max-h-[min(320px,46vh)] rounded-md border border-border-main bg-disabled md:max-h-[min(400px,52vh)] lg:max-h-none" />
      )}
    </div>
  )
})

export type GalleryOrderDetailModalProps = {
  open: boolean
  onClose: () => void
  sectionCategory: string
  order: PublicGalleryOrder | null
  onPhotoClick: (photo: PublicGalleryPhoto) => void
  canManage?: boolean
  onEdit?: () => void
  onDelete?: () => Promise<void>
}

export function GalleryOrderDetailModal({
  open,
  onClose,
  sectionCategory,
  order,
  onPhotoClick,
  canManage = false,
  onEdit,
  onDelete,
}: GalleryOrderDetailModalProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [deleteError, setDeleteError] = React.useState<string | null>(null)
  const menuRootRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  React.useEffect(() => {
    if (!menuOpen) return

    const onPointerDown = (e: PointerEvent) => {
      const root = menuRootRef.current
      if (!root) return
      const target = e.target
      if (target instanceof Node && root.contains(target)) return
      setMenuOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [menuOpen])

  React.useEffect(() => {
    if (!open) return
    setMenuOpen(false)
    setConfirmOpen(false)
    setIsDeleting(false)
    setDeleteError(null)
  }, [open, order?.uuid])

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

  const photos = React.useMemo(() => {
    if (!order) return []
    return pickOrderPhotosForGallerySection(order, sectionCategory)
  }, [order, order?.uuid, sectionCategory])

  if (!open || !order) return null

  const title =
    order.name?.trim() ||
    (order.number?.trim() ? `Заказ ${order.number.trim()}` : 'Работа')
  const descriptionHtml = order.description?.trim() || ''
  const materials = order.materials

  const stubMaterialLabels = ['Каталог материалов', 'Образцы', 'Скоро на сайте']

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-m py-xxl"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-order-detail-title"
    >
      <div className="flex w-full min-h-0 max-w-[960px] flex-col items-center justify-center">
        <div className="relative isolate flex max-h-[calc(min(100vh,100dvh)-8rem)] w-full flex-col overflow-visible rounded-lg bg-bg-section shadow-modal">
          <div className="relative z-[100] flex shrink-0 items-center justify-end gap-s rounded-t-lg bg-bg-section px-l py-l">
            {canManage ? (
              <div className="relative" ref={menuRootRef}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen((v) => !v)
                    setDeleteError(null)
                  }}
                  className={iconHitButtonClassName}
                  aria-label="Действия"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                >
                  <DotsVerticalIcon className={iconControlClassName} />
                </button>

                {menuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 z-[110] mt-xs min-w-[16.5rem] max-w-[min(calc(100vw-2rem),22rem)] rounded-md border border-border-main bg-bg-section overflow-hidden"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      className={cn(
                        modalDialogMenuItemClass,
                        'py-m hover:bg-disabled',
                        !onEdit && 'opacity-50 pointer-events-none',
                      )}
                      onClick={() => {
                        setMenuOpen(false)
                        onEdit?.()
                      }}
                    >
                      Редактировать
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      className={cn(
                        modalDialogMenuItemClass,
                        'py-m text-error hover:bg-disabled',
                        !onDelete && 'opacity-50 pointer-events-none',
                      )}
                      onClick={() => {
                        setMenuOpen(false)
                        setConfirmOpen(true)
                        setDeleteError(null)
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className={iconHitButtonClassName}
              aria-label="Закрыть карточку"
            >
              <CloseIcon className={iconControlClassName} />
            </button>
          </div>

          <div className="news-modal-scroll min-h-0 flex-1 overflow-y-auto pl-xxl pr-xxl pb-xl pt-0 mb-l">
            <div className="grid grid-cols-1 items-center gap-xxl md:grid-cols-2 md:gap-xl">
              <div className="flex items-center">
                <OrderPhotoSlider open={open} title={title} photos={photos} onPhotoClick={onPhotoClick} />
              </div>

              <div className="min-w-0">
                <h2
                  id="gallery-order-detail-title"
                  className="text-h2 font-bold text-text-main leading-tight"
                >
                  {title}
                </h2>

                {!isRichTextEmpty(descriptionHtml) ? (
                  <div
                    className={cn(
                      'mt-l text-body text-text-muted',
                      '[&_a]:text-primary [&_a]:underline [&_p]:mb-m [&_p:last-child]:mb-0',
                      '[&_ul]:mb-m [&_ul]:list-outside [&_ul]:list-disc [&_ul]:ps-6',
                      '[&_ol]:mb-m [&_ol]:list-outside [&_ol]:list-decimal [&_ol]:ps-6',
                      '[&_li>p:first-child]:m-0 [&_li>p:first-child]:inline',
                      '[&_li>p:not(:first-child)]:mt-m [&_li>p:not(:first-child)]:block',
                      '[&_li>div:first-child]:m-0 [&_li>div:first-child]:inline',
                      '[&_li>div:not(:first-child)]:mt-m [&_li>div:not(:first-child)]:block',
                      '[&_strong]:font-semibold [&_b]:font-semibold',
                      '[&_em]:italic [&_i]:italic',
                      '[&_u]:underline',
                    )}
                    dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                  />
                ) : (
                  <p className="mt-m text-body text-text-muted">Описание появится позже.</p>
                )}

                <div className="mt-xl">
                  <h3 className="text-caption font-semibold uppercase text-text-muted">Материалы</h3>
                  <div className="mt-m flex flex-wrap gap-s">
                    {materials.length > 0
                      ? materials.map((m) => (
                          <Link
                            key={m.uuid}
                            to="/materials"
                            search={{ material: m.uuid } as never}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(
                              'inline-flex max-w-full items-center rounded-full border border-border-main bg-bg-main px-m py-s',
                              'text-caption font-semibold uppercase text-primary transition-colors',
                              'hover:border-primary-hover hover:text-primary-hover',
                            )}
                          >
                            <span className="truncate">{m.name}</span>
                          </Link>
                        ))
                      : stubMaterialLabels.map((label) => (
                          <span
                            key={label}
                            className="inline-flex cursor-default items-center rounded-full border border-dashed border-border-main bg-disabled/40 px-m py-s text-caption font-medium uppercase text-text-muted"
                          >
                            {label}
                          </span>
                        ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {confirmOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-m py-xxl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) {
              setConfirmOpen(false)
              setDeleteError(null)
            }
          }}
        >
          <div className="w-full max-w-[520px] rounded-lg bg-bg-section shadow-modal border border-border-main p-xl">
            <h3 id="confirm-delete-title" className="text-h3 font-semibold text-text-main">
              Удалить карточку?
            </h3>
            <p className="mt-sm text-body text-text-muted">Карточка пропадёт из галереи сайта.</p>

            {deleteError ? <div className="mt-m text-caption text-error">{deleteError}</div> : null}

            <div className="mt-xl flex items-center justify-end gap-s">
              <button
                type="button"
                className={cn(
                  modalDialogActionButtonClass,
                  'bg-disabled text-text-main hover:opacity-90',
                )}
                disabled={isDeleting}
                onClick={() => {
                  setConfirmOpen(false)
                  setDeleteError(null)
                }}
              >
                Отмена
              </button>

              <button
                type="button"
                className={cn(
                  modalDialogActionButtonClass,
                  'bg-error text-bg-section hover:opacity-90',
                )}
                disabled={!onDelete || isDeleting}
                onClick={async () => {
                  if (!onDelete) return
                  setIsDeleting(true)
                  setDeleteError(null)
                  try {
                    await onDelete()
                    setConfirmOpen(false)
                  } catch (e) {
                    setDeleteError(e instanceof Error ? e.message : 'Не удалось удалить')
                  } finally {
                    setIsDeleting(false)
                  }
                }}
              >
                {isDeleting ? 'Удаление…' : 'Удалить'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
