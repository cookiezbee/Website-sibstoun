import type React from 'react'

import { iconControlClassName, iconHitButtonClassName } from '../../lib/iconClasses'
import { cn } from '../../lib/utils'
import { CloseIcon } from './icons/CloseIcon'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative w-full max-w-md bg-bg-section rounded-lg shadow-modal p-xl">
        <button
          type="button"
          onClick={onClose}
          className={cn(iconHitButtonClassName, 'absolute right-m top-m text-text-muted hover:text-text-main')}
          aria-label="Закрыть"
        >
          <CloseIcon className={iconControlClassName} />
        </button>

        {children}
      </div>
    </div>
  )
}

