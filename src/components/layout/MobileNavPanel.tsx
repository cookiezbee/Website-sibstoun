import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { CloseIcon } from '../ui/icons/CloseIcon'

type MobileNavPanelProps = {
  isOpen: boolean
  onClose: () => void
}

type NavLink = {
  label: string
  to: string
  exact?: boolean
}

const navLinks: NavLink[] = [
  { label: 'Главная', to: '/', exact: true },
  { label: 'О компании', to: '/about' },
  { label: 'Новости', to: '/news' },
  { label: 'Галерея', to: '/gallery' },
  { label: 'Материалы', to: '/materials' },
  { label: 'Продукция', to: '/products' },
  { label: 'Контакты', to: '/contacts' },
]

const activeLinkClasses = 'underline decoration-2 underline-offset-8 text-primary-hover' as const

export function MobileNavPanel({ isOpen, onClose }: MobileNavPanelProps) {
  const [isRendered, setIsRendered] = useState(isOpen)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true)
      setIsActive(false)

      const t = window.setTimeout(() => {
        setIsActive(true)
      }, 0)

      return () => window.clearTimeout(t)
    }

    setIsActive(false)
  }, [isOpen])

  useEffect(() => {
    if (!isRendered) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isRendered])

  if (!isRendered) return null

  const transitionMs = 220

  return (
    <div className="fixed inset-0 z-50">
      <div
        className={[
          'absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200 ease-in-out',
          isActive ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        style={{ transitionDuration: `${transitionMs}ms` }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div
          className={[
            'absolute right-0 top-0 h-full w-full max-w-sm bg-bg-section shadow-[0_10px_32px_0_rgba(0,0,0,0.12)]',
            'transition-transform duration-200 ease-in-out will-change-transform',
            isActive ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
          style={{ transitionDuration: `${transitionMs}ms` }}
          onTransitionEnd={() => {
            if (!isActive) setIsRendered(false)
          }}
          onMouseDown={(e) => {
            e.stopPropagation()
          }}
        >
        <div className="flex items-center justify-between px-xxl py-l border-b border-border-main">
          <h2 className="text-h2 font-extrabold text-primary">
            <Link to="/" onClick={onClose}>
              СибСтоун
            </Link>
          </h2>

          <Button variant="ghost" onClick={onClose} aria-label="Закрыть меню" className="!px-0">
            <CloseIcon className="w-6 h-6" />
          </Button>
        </div>

        <div className="px-xxl py-xl flex flex-col gap-xl">
          <nav aria-label="Мобильная навигация" className="flex flex-col items-start gap-m">
            {navLinks.map((link) => (
              <Button key={link.to} variant="ghost" asChild className="!px-0">
                <Link
                  to={link.to}
                  onClick={onClose}
                  activeProps={{ className: activeLinkClasses }}
                  {...(link.exact ? { activeOptions: { exact: true } } : null)}
                >
                  {link.label}
                </Link>
              </Button>
            ))}
          </nav>

          <Button variant="primary" asChild className="w-full">
            <Link to="/login" onClick={onClose}>
              Калькулятор
            </Link>
          </Button>
        </div>
        </div>
      </div>
    </div>
  )
}

