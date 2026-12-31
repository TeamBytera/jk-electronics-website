import type { CatalogResponse, CatalogSnapshot } from './products-api'

/**
 * The product list as it is when the site is built. It goes into the HTML so
 * crawlers that do not run JavaScript (most AI assistants) can read it. Visitors
 * still get the live list, because the page reloads it in the browser.
 * Prices are left out: the shop can hide or change one at any time, and the HTML
 * would keep the old one until the next build.
 * Returns null when the API cannot be reached: the build must not depend on it.
 */
export async function getCatalogSnapshot(): Promise<CatalogSnapshot | null> {
  const base = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '')
  if (!base) return null
  try {
    // Next.js keeps fetched data in .next/cache between builds, so without a new
    // address each time, a rebuild would publish the old product list again.
    const res = await fetch(`${base}/v1/public/products?build=${Date.now()}`, { signal: AbortSignal.timeout(10_000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const { categories, products } = (await res.json()) as CatalogResponse
    return {
      categories,
      products: products.map(({ slug, title, category, summary, availability, image }) => ({ slug, title, category, summary, availability, image })),
    }
  } catch (e) {
    console.warn(`[seo] Building without products in the HTML and sitemap: ${e instanceof Error ? e.message : e}`)
    return null
  }
}
