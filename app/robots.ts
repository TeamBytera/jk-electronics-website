import type { MetadataRoute } from 'next'
import { INDEXABLE, absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

// Everyone may crawl, including the crawlers behind ChatGPT, Gemini and other
// assistants. Staging is open too, on purpose: a blocked crawler could not see
// the "noindex" on each page, which is what keeps staging out of search.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: INDEXABLE ? absoluteUrl('/sitemap.xml') : undefined,
  }
}
