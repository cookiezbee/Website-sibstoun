import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'
import { Hero } from '../components/sections/Hero'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  component: IndexPage,
})

function IndexPage() {
  return (
    <div>
      <Hero />
    </div>
  )
}

