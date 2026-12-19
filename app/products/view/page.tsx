import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProductView } from './product-view'

// One page for every product: /products/view?slug=... The site is a static
// export, so products the owner adds later cannot get their own pre-built page.
export const metadata: Metadata = {
  title: 'Product | JK Electronics - Wijerama, Nugegoda',
  description: 'Automotive lighting and horn products in stock at JK Electronics, Wijerama, Nugegoda.',
}

export default function ProductPage() {
  return (
    <Suspense fallback={null}>
      <ProductView />
    </Suspense>
  )
}
