import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { ScrollToTopButton } from '../components/layout/ScrollToTopButton'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="antialiased min-h-screen bg-bg-main text-text-main flex flex-col">
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  )
}