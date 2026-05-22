import { Outlet, createRoute } from '@tanstack/react-router'
import { Route as RootRoute } from './__root'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'products',
  component: ProductsLayout,
})

function ProductsLayout() {
  return <Outlet />
}

