import * as React from 'react'

import { CloseIcon } from './icons/CloseIcon'

export type ImageLightboxProps = {
  open: boolean
  onClose: () => void
  imageUrl: string
  imageAlt: string
}

export function ImageLightbox({ open, onClose, imageUrl, imageAlt }: ImageLightboxProps) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-[92vw] max-w-[1100px] max-h-[calc(100vh-64px)] overflow-hidden rounded-lg bg-bg-section shadow-modal">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-l top-l z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/40"
          aria-label="Закрыть"
        >
          <CloseIcon className="h-6 w-6" />
        </button>

        <div className="h-[calc(100vh-64px)] max-h-[calc(100vh-64px)] w-full bg-black">
          <img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-contain"
            loading="eager"
          />
        </div>
      </div>
    </div>
  )
}

