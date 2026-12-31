"use client"

import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ImageOff, Loader2, MessageCircle, Search } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Pagination, readPageSize } from './Pagination'
import { ProductPrice } from './ProductPrice'
import { Reveal } from './ui/Reveal'
import { IMAGES, WHATSAPP_LINK } from '@/data/site'
import { productHref, useCatalog, type CatalogSnapshot } from '@/lib/products-api'
import { applyPrice, isRangeReversed, NO_PRICE_VIEW, PRICE_SORTS, readSort, wholeRupees, type PriceView } from '@/lib/product-filters'
import { rememberProductList } from '@/lib/list-address'
import { whatsappTo } from '@/lib/whatsapp'

/** 4 columns x 3 rows on a laptop, 6 x 2 on a large monitor. */
const DEFAULT_PAGE_SIZE = 12

type View = PriceView & { category: string; search: string; size: number; page: number }

/** Everything "Clear filters" resets. The page size stays. */
const NO_FILTERS = { ...NO_PRICE_VIEW, category: 'ALL', search: '' }

const priceField =
  'h-10 rounded-md border border-white/10 bg-slate-900/50 px-3 font-sans text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors focus:border-[#E11D2E]/50 focus:ring-1 focus:ring-[#E11D2E]/30'

function readView(): View {
  const params = new URLSearchParams(window.location.search)
  return {
    category: params.get('category') ?? 'ALL',
    search: params.get('q') ?? '',
    sort: readSort(params.get('sort')),
    min: wholeRupees(params.get('min') ?? ''),
    max: wholeRupees(params.get('max') ?? ''),
    size: readPageSize(params.get('size'), DEFAULT_PAGE_SIZE),
    page: Math.max(1, Math.floor(Number(params.get('page'))) || 1),
  }
}

/**
 * Reports every change of the address (Back, Forward, the menu link). It is its
 * own component because useSearchParams leaves everything up to the nearest
 * Suspense out of the built HTML, and the product list has to stay in there
 * for search engines.
 */
function AddressWatcher({ onChange }: { onChange: () => void }) {
  const params = useSearchParams()
  useEffect(onChange, [params, onChange])
  return null
}

export function Products({ snapshot }: { snapshot: CatalogSnapshot | null }) {
  const [view, setView] = useState<View>({ ...NO_FILTERS, size: DEFAULT_PAGE_SIZE, page: 1 })
  const listTop = useRef<HTMLElement>(null)
  const followAddress = useCallback(() => {
    rememberProductList()
    setView(readView())
  }, [])

  // The filters and page live in the address, so Back from a product returns to the same list.
  function show(changes: Partial<View>) {
    const next = { ...view, page: 1, ...changes }
    const params = new URLSearchParams()
    if (next.category !== 'ALL') params.set('category', next.category)
    if (next.search) params.set('q', next.search)
    if (next.sort) params.set('sort', next.sort)
    if (next.min) params.set('min', next.min)
    if (next.max) params.set('max', next.max)
    if (next.size !== DEFAULT_PAGE_SIZE) params.set('size', String(next.size))
    if (next.page > 1) params.set('page', String(next.page))
    const query = params.toString()
    setView(next)
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname)
  }

  const catalog = useCatalog(snapshot)
  const products = catalog.state === 'ready' ? catalog.data.products : []
  const pricesPending = products.some((p) => p.priceState === 'pending')
  const categories = [
    { id: 'ALL', name: 'All' },
    ...(catalog.state === 'ready' ? catalog.data.categories : []),
  ]

  const matchingProducts = products.filter((product) => {
    const matchesCategory =
      view.category === 'ALL' || product.categoryId === view.category
    const matchesSearch =
      product.name.toLowerCase().includes(view.search.toLowerCase()) ||
      product.description.toLowerCase().includes(view.search.toLowerCase())
    return matchesCategory && matchesSearch
  })
  const filteredProducts = applyPrice(matchingProducts, view)
  const hasRange = view.min !== '' || view.max !== ''
  const isFiltered = hasRange || view.sort !== '' || view.category !== 'ALL' || view.search !== ''

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / view.size))
  const page = Math.min(view.page, totalPages)
  const firstShown = (page - 1) * view.size

  function turnTo(next: number, size = view.size) {
    show({ page: next, size })
    listTop.current?.scrollIntoView({ block: 'start' })
  }

  // Function to determine availability badge styling
  const getAvailabilityStyle = (status: string) => {
    switch (status.toUpperCase()) {
      case 'IN STOCK':
        return 'text-white bg-emerald-600/90 border border-emerald-500 backdrop-blur-sm font-semibold shadow-lg shadow-emerald-900/30'
      case 'LIMITED':
        return 'text-white bg-amber-600/90 border border-amber-500 backdrop-blur-sm font-semibold shadow-lg shadow-amber-900/30'
      case 'PRE-ORDER':
        return 'text-white bg-rose-600/90 border border-rose-500 backdrop-blur-sm font-semibold shadow-lg shadow-rose-900/30'
      default:
        return 'text-white bg-slate-600/90 border border-slate-500 backdrop-blur-sm font-semibold'
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-950 pb-20">
      <Suspense fallback={null}>
        <AddressWatcher onChange={followAddress} />
      </Suspense>

      {/* Products Header */}
      <PageHeader
        crumb="Products"
        eyebrow="INVENTORY"
        title="PRODUCTS IN STORE"
        subtitle="A display of the headlights, bulbs, lighting and horn systems we stock. Message us to check current pricing and fitment."
        image={IMAGES.projector}
      />

      {/* Filter and Search Bar Section */}
      <section className="relative z-10 pb-10">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Category Filter Tabs (Pill Buttons) */}
            <div className="flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={view.category === category.id}
                  onClick={() => show({ category: category.id })}
                  className={`rounded-full px-5 py-2 font-display text-xs font-normal uppercase tracking-widest transition-all ${
                    view.category === category.id
                      ? 'bg-[#E11D2E] text-white shadow-lg shadow-[#E11D2E]/25'
                      : 'border border-white/10 bg-slate-950/40 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={view.search}
                onChange={(e) => show({ search: e.target.value })}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full rounded-md border border-white/10 bg-slate-900/50 py-2.5 pl-10 pr-4 font-sans text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors focus:border-[#E11D2E]/50 focus:ring-1 focus:ring-[#E11D2E]/30"
              />
            </div>
          </div>

          {/* Price sorting and range */}
          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4">
            <label className="flex w-full flex-col gap-1.5 font-sans text-xs text-slate-400 sm:w-auto">
              Sort by
              <select value={view.sort} onChange={(e) => show({ sort: readSort(e.target.value) })} className={`${priceField} sm:w-52 [&>option]:bg-slate-900`}>
                <option value="">Featured</option>
                {PRICE_SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className="w-full min-w-0 sm:w-auto">
              <legend className="mb-1.5 font-sans text-xs text-slate-400">Price range (Rs.)</legend>
              <div className="flex items-center gap-2">
                {(['min', 'max'] as const).map((end) => (
                  <input
                    key={end}
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={view[end]}
                    onChange={(e) => show({ [end]: wholeRupees(e.target.value) })}
                    placeholder={end === 'min' ? 'From' : 'To'}
                    aria-label={end === 'min' ? 'Lowest price in rupees' : 'Highest price in rupees'}
                    className={`${priceField} w-full min-w-0 sm:w-28`}
                  />
                ))}
              </div>
            </fieldset>
            {isFiltered && (
              <button
                type="button"
                onClick={() => show(NO_FILTERS)}
                className="h-10 font-sans text-sm text-slate-300 underline underline-offset-4 transition-colors hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>
          {hasRange && (
            <p className="mt-3 font-sans text-xs text-slate-400" role="status">
              {isRangeReversed(view)
                ? 'The From price is higher than the To price.'
                : 'Products without a listed price are not shown while a price range is set.'}
            </p>
          )}
        </div>
      </section>

      {/* Products Grid Section */}
      <section ref={listTop} className="scroll-mt-20 py-8">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          {catalog.state === 'loading' || (pricesPending && (hasRange || view.sort !== '')) ? (
            <p className="flex items-center justify-center gap-2 py-20 font-sans text-sm text-slate-400" role="status">
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Loading products…
            </p>
          ) : catalog.state === 'error' ? (
            <Reveal className="py-20 text-center">
              <h3 className="font-display text-xl font-normal uppercase tracking-wider text-slate-300">
                Products could not be loaded
              </h3>
              <p className="mt-2 font-sans text-sm text-slate-500">
                Please refresh the page, or message us on WhatsApp for what we have in stock.
              </p>
            </Reveal>
          ) : filteredProducts.length === 0 ? (
            <Reveal className="py-20 text-center">
              <h3 className="font-display text-xl font-normal uppercase tracking-wider text-slate-500">
                No Products Found
              </h3>
              <p className="mt-2 font-sans text-sm text-slate-600">
                Try adjusting your search, category or price range.
              </p>
            </Reveal>
          ) : (
            <>
              {totalPages > 1 && (
                <p className="mb-4 font-sans text-sm text-slate-400" aria-live="polite">
                  Showing {firstShown + 1}–{Math.min(firstShown + view.size, filteredProducts.length)} of {filteredProducts.length} products
                </p>
              )}
              {/* Products on other pages are hidden, not left out, so crawlers that don't run JavaScript still read them all. */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 min-[120rem]:grid-cols-6">
                {filteredProducts.map((product, i) => {
                  const whatsappUrl = whatsappTo(
                    `Hi JK Electronics, I'm inquiring about the "${product.name}" listed in your inventory.`
                  )

                  return (
                    <div key={product.slug} hidden={i < firstShown || i >= firstShown + view.size}>
                      <Reveal delay={Math.min(i % view.size, 8) * 0.05} className="h-full">
                        <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/5 bg-slate-900 transition-all hover:border-[#E11D2E]/30 hover:shadow-xl hover:shadow-black/50">
                          {/* Product Image Container */}
                          <Link href={productHref(product.slug)} className="block relative overflow-hidden bg-slate-950 aspect-[16/10]">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.imageAlt}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                              />
                            ) : (
                              <span className="flex h-full w-full items-center justify-center text-slate-700">
                                <ImageOff className="h-10 w-10" aria-hidden="true" />
                              </span>
                            )}
                        
                            {/* Availability Badge */}
                            <div className="absolute right-2 top-2 flex">
                              <span className={`stay-dark rounded-full px-2 py-0.5 font-sans text-[0.625rem] font-semibold uppercase tracking-wider ${getAvailabilityStyle(product.availability)}`}>
                                {product.availability}
                              </span>
                            </div>
                          </Link>

                          {/* Product Details */}
                          <div className="flex flex-grow flex-col p-3 sm:p-3.5">
                            {/* Category */}
                            <span className="font-display text-[0.6875rem] font-semibold tracking-wider text-[#E11D2E] uppercase">
                              {product.category}
                            </span>

                            {/* Name */}
                            <Link href={productHref(product.slug)} className="hover:text-[#E11D2E] transition-colors">
                              <h3 className="mt-1 line-clamp-2 break-words font-display text-[0.9375rem] font-normal uppercase leading-snug tracking-wide text-white">
                                {product.name}
                              </h3>
                            </Link>

                            {/* Description */}
                            <p className="mt-1 line-clamp-2 break-words font-sans text-xs leading-relaxed text-slate-400">
                              {product.description}
                            </p>
                            <ProductPrice product={product} className="mt-1.5 font-display text-sm tracking-wide" />

                            {/* Action Buttons */}
                            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
                              <Link
                                href={productHref(product.slug)}
                                className="inline-flex items-center justify-center rounded-md border border-white/10 bg-slate-950/40 py-2 font-display text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-300 transition-all hover:border-[#E11D2E] hover:text-white hover:bg-slate-900"
                              >
                                Details
                              </Link>
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#E11D2E]/10 border border-[#E11D2E]/20 py-2 font-display text-[0.6875rem] font-semibold uppercase tracking-wider text-[#E11D2E] transition-all hover:bg-[#E11D2E] hover:text-white"
                              >
                                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                                Ask
                              </a>
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  )
                })}
              </div>
              <Pagination
                label="Product pages"
                page={page}
                pageSize={view.size}
                total={filteredProducts.length}
                onPage={(next) => turnTo(next)}
                onPageSize={(size) => turnTo(1, size)}
              />
            </>
          )}
        </div>
      </section>

      {/* Look for Something Specific section */}
      <section className="relative py-12">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-2xl border border-white/5 bg-slate-900/60 p-8 text-center sm:p-10">
              <h2 className="font-display text-2xl font-normal uppercase tracking-wider text-white sm:text-3xl">
                LOOKING FOR SOMETHING SPECIFIC?
              </h2>
              <p className="mx-auto mt-2 max-w-xl font-sans text-sm leading-relaxed text-slate-400">
                We stock and source many more parts than shown here. Message us with your vehicle and requirement — we&apos;ll find the right fit.
              </p>
              <div className="mt-6">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 font-display text-sm font-normal uppercase tracking-widest text-white shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-5 w-5 fill-white text-[#25D366]" />
                  ENQUIRE ON WHATSAPP
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
