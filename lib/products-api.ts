"use client"

import { useEffect, useState } from 'react'
import { API_BASE } from './booking-api'
import { productPath } from './product-path'

// Products now live in the database and are managed in the owner portal.
// The site is a static export, so pages load them in the browser.

export type ApiAvailability = 'IN_STOCK' | 'LIMITED' | 'PRE_ORDER' | 'OUT_OF_STOCK'
type ApiImage = { url: string; alt: string }

export type ApiProductCard = {
  slug: string
  title: string
  category: { id: string; name: string }
  summary: string
  availability: ApiAvailability
  /** The one price; null when the product is priced by model or has no price. */
  priceMinLkr: number | null
  /** True when the models have their own prices. An API from before that does not send it. */
  priceByModel?: boolean
  /** What the customer pays while the item is on sale; null when it is not. */
  salePriceLkr: number | null
  /** What the customer pays, for each priced model too. An API from before price sorting does not send it. */
  pricesToPayLkr?: number[]
  /** False when the shop chose not to show the price; the prices are then left out. An older API does not send it. */
  showPrice?: boolean
  image: ApiImage | null
}

export type ApiProduct = Omit<ApiProductCard, 'image'> & {
  descriptionHtml: string
  features: string[]
  models: { name: string; availability: ApiAvailability; priceLkr?: number | null; salePriceLkr?: number | null }[]
  images: ApiImage[]
}

/** The shape the product components render. */
export type CatalogProduct = {
  slug: string
  name: string
  description: string
  /** Sanitised by the API (allow-listed tags, no attributes). */
  descriptionHtml?: string
  category: string
  categoryId: string
  availability: string
  price: string | null
  priceLkr: number | null
  /** Null when it is not on sale. */
  salePrice: string | null
  saleLkr: number | null
  /** What the customer pays after the discount, one for each different model price, lowest first. Empty when there is no price. */
  pricesToPay: number[]
  /** "pending" until the live list has arrived; "hidden" when the shop wants to be asked for it. */
  priceState: 'shown' | 'hidden' | 'pending'
  image: string | null
  imageAlt: string
  additionalImages?: { src: string; alt: string }[]
  features?: string[]
  models?: { name: string; availability: string; price: string | null; salePrice: string | null; payLkr: number | null }[]
}

export const AVAILABILITY_LABEL: Record<ApiAvailability, string> = {
  IN_STOCK: 'In Stock',
  LIMITED: 'Limited',
  PRE_ORDER: 'Pre-Order',
  OUT_OF_STOCK: 'Out of Stock',
}

const rupees = (n: number) => `Rs. ${n.toLocaleString('en-LK')}`

const priceLabel = (lkr: number | null | undefined) => (lkr == null ? null : rupees(lkr))

export const imageSrc = (url: string) => `${API_BASE}${url}`

export const productHref = productPath

function fromCard(p: ApiProductCard): CatalogProduct {
  const onePrice = p.salePriceLkr ?? p.priceMinLkr
  return {
    slug: p.slug,
    name: p.title,
    description: p.summary,
    category: p.category.name,
    categoryId: p.category.id,
    availability: AVAILABILITY_LABEL[p.availability],
    price: p.priceByModel ? 'Price depends on model' : priceLabel(p.priceMinLkr),
    priceLkr: p.priceMinLkr,
    // An API version from before discounts does not send it.
    salePrice: priceLabel(p.salePriceLkr),
    saleLkr: p.salePriceLkr ?? null,
    pricesToPay: p.pricesToPayLkr ?? (onePrice === null ? [] : [onePrice]),
    priceState: p.showPrice === false ? 'hidden' : 'shown',
    image: p.image ? imageSrc(p.image.url) : null,
    imageAlt: p.image?.alt ?? p.title,
  }
}

function fromProduct(p: ApiProduct): CatalogProduct {
  const first = p.images[0]
  return {
    ...fromCard({ ...p, image: first ?? null }),
    descriptionHtml: p.descriptionHtml,
    additionalImages: p.images.map((i) => ({ src: imageSrc(i.url), alt: i.alt })),
    features: p.features,
    models: p.models.map((m) => ({
      name: m.name,
      availability: AVAILABILITY_LABEL[m.availability],
      price: priceLabel(m.priceLkr),
      salePrice: priceLabel(m.salePriceLkr),
      payLkr: m.salePriceLkr ?? m.priceLkr ?? null,
    })),
  }
}

type Load<T> = { state: 'loading' } | { state: 'error'; notFound: boolean } | { state: 'ready'; data: T }

async function getJson<T>(path: string): Promise<T> {
  if (!API_BASE) throw new Error('NO_API')
  const res = await fetch(`${API_BASE}${path}`)
  if (res.status === 404) throw new Error('NOT_FOUND')
  if (!res.ok) throw new Error('FAILED')
  return (await res.json()) as T
}

/** What GET /v1/public/products returns. */
export type CatalogResponse = { categories: { id: string; name: string }[]; products: ApiProductCard[] }

/** The same list without prices, as it is built into the HTML. */
export type CatalogSnapshot = { categories: CatalogResponse['categories']; products: Omit<ApiProductCard, 'priceMinLkr' | 'priceByModel' | 'salePriceLkr' | 'pricesToPayLkr' | 'showPrice'>[] }

export type Catalog = { categories: { id: string; name: string }[]; products: CatalogProduct[] }

function toCatalog(r: CatalogResponse): Catalog {
  const products = r.products.map(fromCard)
  // Only offer filters for categories that have something in them.
  const used = new Set(products.map((p) => p.categoryId))
  return { categories: r.categories.filter((c) => used.has(c.id)), products }
}

function fromSnapshot({ categories, products }: CatalogSnapshot): Catalog {
  const catalog = toCatalog({ categories, products: products.map((p) => ({ ...p, priceMinLkr: null, salePriceLkr: null })) })
  return { ...catalog, products: catalog.products.map((p) => ({ ...p, priceState: 'pending' })) }
}

/** The live product list. Starts from the build-time snapshot, when there is one. */
export function useCatalog(snapshot: CatalogSnapshot | null): Load<Catalog> {
  const [load, setLoad] = useState<Load<Catalog>>(() =>
    snapshot ? { state: 'ready', data: fromSnapshot(snapshot) } : { state: 'loading' },
  )
  useEffect(() => {
    let live = true
    getJson<CatalogResponse>('/v1/public/products').then(
      (r) => live && setLoad({ state: 'ready', data: toCatalog(r) }),
      () => live && setLoad({ state: 'error', notFound: false }),
    )
    return () => {
      live = false
    }
  }, [])
  return load
}

export function useProduct(slug: string | null): Load<CatalogProduct> {
  const [load, setLoad] = useState<Load<CatalogProduct>>({ state: 'loading' })
  useEffect(() => {
    let live = true
    if (!slug) {
      Promise.resolve().then(() => live && setLoad({ state: 'error', notFound: true }))
    } else {
      getJson<ApiProduct>(`/v1/public/products/${encodeURIComponent(slug)}`).then(
        (p) => live && setLoad({ state: 'ready', data: fromProduct(p) }),
        (e: unknown) => live && setLoad({ state: 'error', notFound: e instanceof Error && e.message === 'NOT_FOUND' }),
      )
    }
    return () => {
      live = false
    }
  }, [slug])
  return load
}
