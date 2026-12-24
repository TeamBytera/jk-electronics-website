import { Suspense } from 'react'
import { ProductView } from './product-view'
import { pageMetadata } from '@/lib/seo'

// One page for every product: /products/view?slug=... The site is a static
// export, so products the owner adds later cannot get their own pre-built page.
export const metadata = pageMetadata({
  title: 'Product | JK Electronics, Wijerama, Nugegoda',
  description:
    'Automotive lighting and horn products at JK Electronics, Wijerama, Nugegoda.',
  path: '/products/view',
  // The browser sets the address of the product being shown (lib/use-product-seo.ts).
  canonical: false,
})

export default function ProductPage() {
  return (
    <Suspense fallback={null}>
      <ProductView />
    </Suspense>
  )
}
