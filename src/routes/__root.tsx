import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="antialiased min-h-screen bg-bg-main text-text-main flex flex-col">
      <Header />

      <main className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}