import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { iconControlClassName } from '../../lib/iconClasses'
import { navActiveLinkClasses } from '../../lib/navActiveClasses'
import { HeaderAuthActions } from './HeaderAuthActions'
import { MobileNavPanel } from './MobileNavPanel'
import { ProductsNavDropdown } from './ProductsNavDropdown'
import { Button } from '../ui/Button'
import { MenuIcon } from '../ui/icons/MenuIcon'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-section shadow-[0_10px_32px_0_rgba(0,0,0,0.12)]">
      <div className="max-w-full mx-auto px-xxl py-l flex items-center justify-between">
        <h2 className="text-h2 font-extrabold text-primary">
          <Link to="/">СибСтоун</Link>
        </h2>

        <nav className="hidden xl:flex items-center gap-l">
          <Button variant="ghost" asChild>
            <Link to="/" activeProps={{ className: navActiveLinkClasses }} activeOptions={{ exact: true }}>
              Главная
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/about" activeProps={{ className: navActiveLinkClasses }}>
              О компании
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/news" search={{ edit: null } as never} activeProps={{ className: navActiveLinkClasses }}>
              Новости
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/gallery" search={{ editOrder: null } as never} activeProps={{ className: navActiveLinkClasses }}>
              Галерея
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link
              to="/materials"
              search={{ material: null } as never}
              activeProps={{ className: navActiveLinkClasses }}
              activeOptions={{ includeSearch: false }}
            >
              Материалы
            </Link>
          </Button>
          <ProductsNavDropdown variant="header" />
          <Button variant="ghost" asChild>
            <Link to="/contacts" activeProps={{ className: navActiveLinkClasses }}>
              Контакты
            </Link>
          </Button>
        </nav>

        <div className="hidden xl:flex">
          <HeaderAuthActions />
        </div>

        <div className="xl:hidden">
          <Button
            variant="ghost"
            aria-label="Открыть меню"
            onClick={() => setIsOpen(true)}
            className="!px-0"
          >
            <MenuIcon className={iconControlClassName} />
          </Button>
        </div>
      </div>

      <MobileNavPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  )
}