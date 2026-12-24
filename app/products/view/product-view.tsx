"use client"

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Loader2, MessageCircle } from 'lucide-react'
import { ProductDetail } from '@/components/ProductDetail'
import { WHATSAPP_LINK } from '@/data/site'
import { useProduct } from '@/lib/products-api'
import { useProductSeo } from '@/lib/use-product-seo'

export function ProductView() {
  const slug = useSearchParams().get('slug')
  const load = useProduct(slug)

  useProductSeo(load.state === 'ready' ? load.data : null, load.state === 'error' && load.notFound)

  if (load.state === 'ready') return <ProductDetail key={load.data.slug} product={load.data} />

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-950 px-4 pt-28 pb-20">
      {load.state === 'loading' ? (
        <p className="flex items-center gap-2 font-sans text-sm text-slate-400" role="status">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Loading product…
        </p>
      ) : (
        <div className="max-w-md text-center">
          <h1 className="font-display text-3xl font-normal uppercase tracking-wider text-white">
            {load.notFound ? 'Product not found' : 'Could not load this product'}
          </h1>
          <p className="mt-3 font-sans text-sm text-slate-400">
            {load.notFound
              ? 'It may have been removed or renamed. Have a look at what we have now.'
              : 'Please refresh the page, or message us on WhatsApp.'}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-md bg-[#E11D2E] px-6 py-3 font-display text-sm uppercase tracking-widest text-white hover:bg-[#b81422]"
            >
              All products
            </Link>
            {WHATSAPP_LINK && (
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-3 font-display text-sm uppercase tracking-widest text-white hover:border-[#25D366] hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
