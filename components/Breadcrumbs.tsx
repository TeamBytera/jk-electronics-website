import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { INDEXABLE, absoluteUrl, jsonLd } from '@/lib/seo'

type Crumb = {
  label: string
  /** Public address, for search engines. Left out for the page itself. */
  path?: string
  /** Where the link goes, when that differs from `path` (a list with its filters). */
  href?: string
}

/** Home › Products › LED Headlight. The last item is the page itself. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: 'Home', path: '/' }, ...items]
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ label, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      ...(path && { item: absoluteUrl(path) }),
    })),
  }

  return (
    <nav aria-label="Breadcrumb" className="min-w-0 font-sans text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map(({ label, path, href }, i) => (
          <li
            key={i}
            aria-current={path ? undefined : 'page'}
            className="flex min-w-0 items-center gap-2 font-semibold text-white [overflow-wrap:anywhere]"
          >
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />}
            {path ? (
              <Link href={href ?? path} className="font-normal text-slate-300 underline-offset-4 hover:text-white hover:underline">
                {label}
              </Link>
            ) : (
              label
            )}
          </li>
        ))}
      </ol>
      {INDEXABLE && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />}
    </nav>
  )
}
