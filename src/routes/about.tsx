import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'
import { AboutHero } from '../components/sections/AboutHero'
import { AboutProcess } from '../components/sections/AboutProcess'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'about',
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      <AboutHero />
      <AboutProcess />
    </div>
  )
}

