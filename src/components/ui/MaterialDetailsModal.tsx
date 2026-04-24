import * as React from 'react'

import { CloseIcon } from './icons/CloseIcon'

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23EAEBEA'/%3E%3C/svg%3E"

export type MaterialDetailsModalMaterial = {
  imagePlaceholderUrl: string
  category: string
  title: string
  characteristics: string
  application: string
  advantages: string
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-[80vw] max-w-[1000px] max-h-[calc(100vh-64px)] overflow-hidden rounded-lg bg-bg-section shadow-modal">
        <div className="grid h-full grid-cols-1 md:grid-cols-2">
          <div className="relative h-full">
            <img
              src={material.imagePlaceholderUrl}
              alt={material.title}
              className="h-full w-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE
              }}
            />
          </div>

          <div className="relative h-full overflow-y-auto p-xxl">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-l top-l inline-flex h-6 w-6 items-center justify-center rounded-full text-primary hover:text-primary-hover"
              aria-label="Закрыть"
            >
              <CloseIcon className="h-6 w-6" />
            </button>

            <p className="text-caption font-semibold uppercase text-text-muted leading-none">
              {material.category}
            </p>
            <h3 className="text-h2 font-bold text-text-main mt-s">
              {material.title}
            </h3>

            <p className="mt-xl text-caption font-semibold uppercase text-text-muted">
              ХАРАКТЕРИСТИКИ
            </p>
            <p className="mt-s text-body font-normal text-text-main">
              {material.characteristics}
            </p>

            <p className="mt-xl text-caption font-semibold uppercase text-text-muted">
              ПРИМЕНЕНИЕ
            </p>
            <p className="mt-s text-body font-normal text-text-main">
              {material.application}
            </p>

            <p className="mt-xl text-caption font-semibold uppercase text-text-muted">
              ПРЕИМУЩЕСТВА
            </p>
            <p className="mt-s text-body font-normal text-text-main">
              {material.advantages}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

