import * as React from 'react'

import { iconControlClassName, iconHitButtonClassName } from '../../lib/iconClasses'
import { cn } from '../../lib/utils'
import { CloseIcon } from './icons/CloseIcon'

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23EAEBEA'/%3E%3C/svg%3E"

export type MaterialDetailsModalMaterial = {
  imageUrl: string | null
  category: string
  title: string
  description?: string | null
  producer?: string | null
  color?: string | null
  collection?: string | null
  thickness?: string | null
}

export type MaterialDetailsModalProps = {
  open: boolean
  onClose: () => void
  material: MaterialDetailsModalMaterial
}

export function MaterialDetailsModal({
  open,
  onClose,
  material,
}: MaterialDetailsModalProps) {
  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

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

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-m"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative flex max-h-[min(92dvh,calc(100vh-2rem))] w-full max-w-[1000px] flex-col overflow-hidden rounded-lg bg-bg-section shadow-modal">
        <button
          type="button"
          onClick={onClose}
          className={cn(
            iconHitButtonClassName,
            'absolute right-m top-m z-30 rounded-full border-0 bg-bg-section',
          )}
          aria-label="Закрыть"
        >
          <CloseIcon className={iconControlClassName} />
        </button>

        <div className="flex min-h-0 flex-1 flex-col md:grid md:grid-cols-2">
          <div className="relative order-1 max-h-[min(300px,46vh)] min-h-[220px] shrink-0 overflow-hidden bg-disabled md:order-none md:max-h-none md:h-full md:min-h-0">
            <img
              src={material.imageUrl || FALLBACK_IMAGE}
              alt={material.title}
              className="h-full w-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE
              }}
            />
          </div>

          <div className="order-2 min-h-0 overflow-y-auto overscroll-contain px-xxl pb-xxl pt-14 text-center md:order-none md:px-xxl md:pb-xxl md:pt-xxl md:text-left">
            <p className="text-caption font-semibold uppercase text-text-muted leading-none">
              {material.category}
            </p>
            <h3 className="text-h2 font-bold text-text-main mt-s">{material.title}</h3>

            <p className="mt-xl text-caption font-semibold uppercase text-text-muted">Описание</p>
            <p className="mt-s text-body font-normal text-text-main">
              {material.description?.trim() ? material.description : '—'}
            </p>

            <div className="mt-xl space-y-m">
              <div>
                <p className="text-caption font-semibold uppercase text-text-muted">Производитель</p>
                <p className="mt-xs text-body text-text-main">{material.producer?.trim() || '—'}</p>
              </div>
              <div>
                <p className="text-caption font-semibold uppercase text-text-muted">Цвет</p>
                <p className="mt-xs text-body text-text-main">{material.color?.trim() || '—'}</p>
              </div>
              <div>
                <p className="text-caption font-semibold uppercase text-text-muted">Коллекция</p>
                <p className="mt-xs text-body text-text-main">{material.collection?.trim() || '—'}</p>
              </div>
              <div>
                <p className="text-caption font-semibold uppercase text-text-muted">Толщина</p>
                <p className="mt-xs text-body text-text-main">{material.thickness?.trim() || '—'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
