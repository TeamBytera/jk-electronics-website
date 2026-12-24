import { Products } from '@/components/Products'
import { getCatalogSnapshot } from '@/lib/catalog-snapshot'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Car Headlights, LED Kits & Bulbs in Nugegoda | JK Electronics',
  description:
    'See the LED headlights, xenon and halogen bulbs and signal lamps in stock at JK Electronics in Nugegoda. Check stock by socket type and ask for fitting.',
  path: '/products',
})

export default async function ProductsPage() {
  return <Products snapshot={await getCatalogSnapshot()} />
}
