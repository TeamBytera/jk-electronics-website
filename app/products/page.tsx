import { Products } from '@/components/Products'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Products | JK Electronics',
  description: 'Browse our collection of genuine, high-performance automotive lighting products in Nugegoda. We stock Philips LED bulbs, custom projector lenses, flexible DRL kits, and premium auto components.',
}

export default function ProductsPage() {
  return <Products />
}
