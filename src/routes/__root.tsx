import { Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-dvh bg-[color:var(--color-bg-main)] text-[color:var(--color-text-main)]">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-[var(--spacing-xl)]">
        <header className="py-[var(--spacing-xl)] text-[length:var(--text-body)] text-[color:var(--color-text-muted)]">
          [Здесь будет Header]
        </header>

        <main className="flex-1 py-[var(--spacing-xxl)]">
          <Outlet />
        </main>

        <footer className="py-[var(--spacing-xl)] text-[length:var(--text-body)] text-[color:var(--color-text-muted)]">
          [Здесь будет Footer]
        </footer>
      </div>
    </div>
  )
}

