import type { MetadataRoute } from 'next'
import { getCatalogSnapshot } from '@/lib/catalog-snapshot'
import { productPath } from '@/lib/product-path'
import { INDEXABLE, absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

const PAGES = ['/', '/services', '/products', '/book', '/about', '/contact']

// Products added after a deploy are missing here until the next one. Search
// engines still find them through the links on /products.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!INDEXABLE) return []
  const catalog = await getCatalogSnapshot()
  const products = catalog?.products.map((p) => productPath(p.slug)) ?? []
  return [...PAGES, ...products].map((path) => ({ url: absoluteUrl(path) }))
}
