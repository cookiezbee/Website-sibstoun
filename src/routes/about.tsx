import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'
import { AboutHero } from '../components/sections/AboutHero'
import { AboutProcess } from '../components/sections/AboutProcess'
import { AboutStats } from '../components/sections/AboutStats'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'about',
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="mt-xxl mb-xxl flex min-w-0 flex-1 flex-col gap-xxl">
      <AboutHero />
      <AboutProcess />
      <AboutStats />
    </div>
  )
}

