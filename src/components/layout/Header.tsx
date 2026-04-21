import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'

export function Header() {
  return (
    <header className="w-full bg-bg-section shadow-sm border-b border-border-main">
      <div className="max-w-full mx-auto px-xxl py-l flex items-center justify-between">
        <h2 className="text-h2 font-extrabold text-primary">
          <Link to="/">СибСтоун</Link>
        </h2>

        <nav className="flex items-end gap-l">
          <Button variant="ghost" asChild>
            <Link to="/">Главная</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/about">О компании</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/materials">Материалы</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/gallery">Галерея</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/contacts">Контакты</Link>
          </Button>
        </nav>

        <Button variant="primary" asChild>
          <Link to="/login">Вход для партнеров</Link>
        </Button>
      </div>
    </header>
  )
}

