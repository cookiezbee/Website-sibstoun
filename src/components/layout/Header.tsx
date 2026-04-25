import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { MobileNavPanel } from './MobileNavPanel'
import { Button } from '../ui/Button'
import { MenuIcon } from '../ui/icons/MenuIcon'

const activeLinkClasses = 'underline decoration-2 underline-offset-8 text-primary-hover' as const

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="w-full bg-bg-section shadow-[0_10px_32px_0_rgba(0,0,0,0.12)]">
      <div className="max-w-full mx-auto px-xxl py-l flex items-center justify-between">
        <h2 className="text-h2 font-extrabold text-primary">
          <Link to="/">СибСтоун</Link>
        </h2>

        <nav className="hidden xl:flex items-end gap-l">
          <Button variant="ghost" asChild>
            <Link to="/" activeProps={{ className: activeLinkClasses }} activeOptions={{ exact: true }}>
              Главная
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/about" activeProps={{ className: activeLinkClasses }}>
              О компании
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/news" activeProps={{ className: activeLinkClasses }}>
              Новости
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/gallery" activeProps={{ className: activeLinkClasses }}>
              Галерея
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/materials" activeProps={{ className: activeLinkClasses }}>
              Материалы
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/products" activeProps={{ className: activeLinkClasses }}>
              Продукция
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/contacts" activeProps={{ className: activeLinkClasses }}>
              Контакты
            </Link>
          </Button>
        </nav>

        <div className="hidden xl:flex">
          <Button variant="primary" asChild>
            <Link to="/login">Калькулятор</Link>
          </Button>
        </div>

        <div className="xl:hidden">
          <Button
            variant="ghost"
            aria-label="Открыть меню"
            onClick={() => setIsOpen(true)}
            className="!px-0"
          >
            <MenuIcon className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <MobileNavPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  )
}