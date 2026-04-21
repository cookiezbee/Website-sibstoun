import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'materials',
  component: MaterialsPage,
})

function MaterialsPage() {
  return (
    <div>
      <h1 className="mb-[var(--spacing-xl)] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em]">
        Материалы
      </h1>
    </div>
  )
}

