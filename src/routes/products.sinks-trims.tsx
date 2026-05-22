import { createRoute } from '@tanstack/react-router'
import { SinksTrimsStaticGallery } from '../components/sections/SinksTrimsStaticGallery'
import { Route as ProductsRoute } from './products'

export const Route = createRoute({
  getParentRoute: () => ProductsRoute,
  path: 'sinks-trims',
  component: SinksTrimsProductsPage,
})

function SinksTrimsProductsPage() {
  return (
    <div className="mt-xxl mb-xxl flex flex-1 flex-col gap-xxl">
      <SinksTrimsStaticGallery />
    </div>
  )
}
