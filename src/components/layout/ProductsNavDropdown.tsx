import type { MouseEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'

import { PRODUCT_NAV_ITEMS } from '../../constants/productsNav'
import { navActiveLinkClasses } from '../../lib/navActiveClasses'
import { cn } from '../../lib/utils'
import { Button, buttonVariants } from '../ui/Button'
import { ChevronDownIcon } from '../ui/icons/ChevronDownIcon'

type ProductsNavDropdownProps = {
  variant?: 'header' | 'mobile'
  onNavigate?: () => void
}

function closeDetailsFromEvent(e: MouseEvent<HTMLElement>) {
  ;(e.currentTarget.closest('details') as HTMLDetailsElement | null)?.removeAttribute('open')
}

export function ProductsNavDropdown({ variant = 'header', onNavigate }: ProductsNavDropdownProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const sectionActive = pathname.startsWith('/products')
  const isMobile = variant === 'mobile'
  const headerDetailsRef = useRef<HTMLDetailsElement>(null)
  const [headerMenuOpen, setHeaderMenuOpen] = useState(false)

  useEffect(() => {
    if (isMobile || !headerMenuOpen) return

    const onPointerDown = (e: PointerEvent) => {
      const root = headerDetailsRef.current
      if (!root?.open) return
      const target = e.target
      if (target instanceof Node && !root.contains(target)) {
        root.removeAttribute('open')
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isMobile, headerMenuOpen])

  const subnav = (
    <nav
      aria-label="Каталог, подразделы"
      className={cn(
        'flex flex-col',
        isMobile ? 'w-full items-center gap-m' : 'w-full gap-0',
      )}
    >
      {PRODUCT_NAV_ITEMS.map((item) => (
        <Button
          key={item.path}
          variant="ghost"
          asChild
          className={
            isMobile
              ? '!px-0 !text-body max-[399px]:!text-caption justify-center'
              : 'w-full justify-start'
          }
        >
          <Link
            to={item.path}
            activeProps={{ className: navActiveLinkClasses }}
            activeOptions={{ exact: true }}
            onClick={(e) => {
              closeDetailsFromEvent(e)
              onNavigate?.()
            }}
          >
            {item.label}
          </Link>
        </Button>
      ))}
    </nav>
  )

  if (isMobile) {
    return (
      <details className="w-full [&[open]_summary_svg]:rotate-180">
        <summary
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            'list-none [&::-webkit-details-marker]:hidden flex w-full cursor-pointer items-center justify-center !px-0 !text-body max-[399px]:!text-caption',
            sectionActive && navActiveLinkClasses,
          )}
        >
          <span className="inline-flex shrink-0 items-center gap-xs translate-x-[calc((1em+var(--spacing-xs))/2)]">
            Каталог
            <ChevronDownIcon className="h-[1em] w-[1em] shrink-0 transition-transform" />
          </span>
        </summary>
        <div className="mt-m w-full border-y border-border-main py-m">{subnav}</div>
      </details>
    )
  }

  return (
    <details
      ref={headerDetailsRef}
      className="relative inline-flex w-fit shrink-0 flex-col self-center [&[open]_summary_svg]:rotate-180"
      onToggle={(e) => setHeaderMenuOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary
        className={cn(
          buttonVariants({ variant: 'ghost' }),
          'list-none [&::-webkit-details-marker]:hidden inline-flex w-fit max-w-full cursor-pointer items-center justify-center gap-xs',
          sectionActive && navActiveLinkClasses,
        )}
      >
        Каталог
        <ChevronDownIcon className="h-[1em] w-[1em] shrink-0 transition-transform" />
      </summary>
      <div className="absolute left-0 z-50 mt-s w-max max-w-[min(22rem,calc(100vw-2*var(--spacing-xxl)))] rounded-md border border-border-main bg-bg-section py-m px-l">
        {subnav}
      </div>
    </details>
  )
}
