import { Link } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { HeaderAuthActions } from './HeaderAuthActions'
import { ProductsNavDropdown } from './ProductsNavDropdown'
import { iconControlClassName } from '../../lib/iconClasses'
import { navActiveLinkClasses } from '../../lib/navActiveClasses'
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
  search?: { editOrder: null } | { edit: null } | { material: null }
}

const navLinksBeforeProducts: NavLink[] = [
  { label: 'Главная', to: '/', exact: true },
  { label: 'О компании', to: '/about' },
  { label: 'Новости', to: '/news', search: { edit: null } },
  { label: 'Галерея', to: '/gallery', search: { editOrder: null } },
  { label: 'Материалы', to: '/materials', search: { material: null } },
]

const navLinksAfterProducts: NavLink[] = [{ label: 'Контакты', to: '/contacts' }]

export function MobileNavPanel({ isOpen, onClose }: MobileNavPanelProps) {
  const [isRendered, setIsRendered] = useState(isOpen)
  const [isActive, setIsActive] = useState(false)
  const asideRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      const id = requestAnimationFrame(() => setIsActive(false))
      return () => cancelAnimationFrame(id)
    }

    let cancelled = false
    const outerId = requestAnimationFrame(() => {
      if (cancelled) return
      setIsRendered(true)
      setIsActive(false)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(outerId)
    }
  }, [isOpen])

  useLayoutEffect(() => {
    if (!isOpen || !isRendered) return

    const el = asideRef.current
    el?.getBoundingClientRect()

    let cancelled = false
    const id = requestAnimationFrame(() => {
      if (!cancelled) setIsActive(true)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(id)
    }
  }, [isOpen, isRendered])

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

  const panel = (
    <div className="fixed inset-0 z-[100] isolate">
      <div
        className={[
          'absolute inset-0 bg-black/50 transition-opacity duration-200 ease-in-out',
          isActive ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        style={{ transitionDuration: `${transitionMs}ms` }}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        aria-hidden
      />
      <aside
        ref={asideRef}
        className={[
          'absolute bottom-0 right-0 top-0 z-10 flex w-[min(100vw,24rem)] min-h-0 flex-col overflow-hidden bg-bg-section shadow-[0_10px_32px_0_rgba(0,0,0,0.12)]',
          'transition-transform duration-200 ease-in-out will-change-transform',
          isActive ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        style={{ transitionDuration: `${transitionMs}ms` }}
        onTransitionEnd={() => {
          if (!isActive) setIsRendered(false)
        }}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-border-main px-xxl py-l">
          <h2 className="text-h2 font-extrabold text-primary">
            <Link to="/" onClick={onClose}>
              СибСтоун
            </Link>
          </h2>

          <Button variant="ghost" onClick={onClose} aria-label="Закрыть меню" className="!px-0">
            <CloseIcon className={iconControlClassName} />
          </Button>
        </div>

        <div className="app-scrollbar flex min-h-0 flex-1 basis-0 flex-col items-center gap-xl overflow-y-auto overflow-x-hidden overscroll-y-contain px-xxl py-xl [-webkit-overflow-scrolling:touch]">
          <nav aria-label="Мобильная навигация" className="flex w-full flex-col items-center gap-m">
            {navLinksBeforeProducts.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                asChild
                className="!px-0 !text-body max-[399px]:!text-caption"
              >
                <Link
                  to={link.to}
                  {...(link.search ? { search: link.search as never } : {})}
                  onClick={onClose}
                  activeProps={{ className: navActiveLinkClasses }}
                  {...(link.exact ? { activeOptions: { exact: true } } : null)}
                >
                  {link.label}
                </Link>
              </Button>
            ))}
            <ProductsNavDropdown variant="mobile" onNavigate={onClose} />
            {navLinksAfterProducts.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                asChild
                className="!px-0 !text-body max-[399px]:!text-caption"
              >
                <Link
                  to={link.to}
                  {...(link.search ? { search: link.search as never } : {})}
                  onClick={onClose}
                  activeProps={{ className: navActiveLinkClasses }}
                  {...(link.exact ? { activeOptions: { exact: true } } : null)}
                >
                  {link.label}
                </Link>
              </Button>
            ))}
          </nav>

          <div className="flex w-full justify-center">
            <HeaderAuthActions layout="full" onMobilePanelClose={onClose} />
          </div>
        </div>
      </aside>
    </div>
  )

  return createPortal(panel, document.body)
}

