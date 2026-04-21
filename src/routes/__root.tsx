import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/layout/Header'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-screen bg-bg-main text-text-main flex flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="py-xl text-center text-text-muted border-t border-border-main">
        [Здесь будет Footer]
      </footer>
    </div>
  )
}