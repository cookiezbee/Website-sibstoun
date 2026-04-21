import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'

const activeLinkClasses = 'underline decoration-2 underline-offset-8 text-primary-hover' as const

export function Header() {
  return (
    <header className="w-full bg-bg-section shadow-[0_10px_32px_0_rgba(0,0,0,0.12)]">
      <div className="max-w-full mx-auto px-xxl py-l flex items-center justify-between">
        <h2 className="text-h2 font-extrabold text-primary">
          <Link to="/">СибСтоун</Link>
        </h2>

        <nav className="flex items-end gap-l">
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

        <Button variant="primary" asChild>
          <Link to="/login">Вход для партнеров</Link>
        </Button>
      </div>
    </header>
  )
}