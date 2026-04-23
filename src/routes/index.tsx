import { createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'
import { Hero } from '../components/sections/Hero'
import { WhyUs } from '../components/sections/WhyUs'
import { MaterialsSection } from '../components/sections/MaterialsSection'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      <Hero />
      <WhyUs />
      <MaterialsSection />
    </div>
  )
}