import { createRoute } from '@tanstack/react-router'
import { ProductCategoriesOverview } from '../components/sections/ProductCategoriesOverview'
import { Route as ProductsRoute } from './products'

export const Route = createRoute({
  getParentRoute: () => ProductsRoute,
  path: '/',
  component: ProductsIndexPage,
})

function ProductsIndexPage() {
  return <ProductCategoriesOverview />
}
