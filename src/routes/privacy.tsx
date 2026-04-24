import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'privacy',
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <h1 className="text-h2 font-semibold text-text-main mb-xl">
          Политика конфиденциальности
        </h1>
        <p className="text-body text-text-muted max-w-2xl">
          Страница в разработке.
        </p>
      </div>
    </section>
  )
}

