import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'news',
  component: NewsPage,
})

function NewsPage() {
  return (
    <div>
      <h1 className="mb-[var(--spacing-xl)] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em]">
        Новости
      </h1>
    </div>
  )
}

