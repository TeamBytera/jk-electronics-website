"use client"

import { useEffect } from 'react'
import type { CatalogProduct } from './products-api'
import { productPath } from './product-path'
import { INDEXABLE, absoluteUrl, jsonLd } from './seo'

const SCHEMA_AVAILABILITY: Record<string, string> = {
  'In Stock': 'InStock',
  Limited: 'LimitedAvailability',
  'Pre-Order': 'PreOrder',
  'Out of Stock': 'OutOfStock',
}

// Google shows a product result only when there is a price, a review or a
// rating, and reports an error otherwise. So products without a price get none.
function productJsonLd(product: CatalogProduct, url: string) {
  const shared = {
    '@type': 'Offer',
    priceCurrency: 'LKR',
    availability: `https://schema.org/${SCHEMA_AVAILABILITY[product.availability] ?? 'InStock'}`,
    url,
  }
  const pay = product.saleLkr ?? product.priceLkr
  // Models can share one price and still have their own discounts.
  const ownDiscounts = product.saleLkr === null && (product.models ?? []).some((m) => m.salePrice !== null)
  // One offer for the product, or one for each model that has a price.
  const offers =
    pay !== null && !ownDiscounts
      ? { ...shared, price: pay }
      : (product.models ?? [])
          .filter((m) => m.payLkr !== null)
          .map((m) => ({ ...shared, name: m.name, price: m.payLkr, availability: `https://schema.org/${SCHEMA_AVAILABILITY[m.availability] ?? 'InStock'}` }))
  if (Array.isArray(offers) && offers.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    image: product.additionalImages?.map((i) => i.src) ?? [],
    offers,
  }
}

function addToHead(tag: 'link' | 'meta' | 'script', attributes: Record<string, string>, text = '') {
  const el = document.createElement(tag)
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  el.textContent = text
  document.head.append(el)
  return el
}

/**
 * All products share one pre-built page, so each product's title, description,
 * canonical address and data are set in the browser. Google runs JavaScript and
 * reads them. A product that does not exist is marked "noindex".
 */
export function useProductSeo(product: CatalogProduct | null, notFound: boolean) {
  useEffect(() => {
    if (!product && !notFound) return
    const added: Element[] = []
    const description = document.querySelector('meta[name="description"]')
    const originalDescription = description?.getAttribute('content') ?? ''

    if (product) {
      document.title = `${product.name} | JK Electronics, Nugegoda`
      description?.setAttribute('content', product.description)
      if (INDEXABLE) {
        const url = absoluteUrl(productPath(product.slug))
        added.push(addToHead('link', { rel: 'canonical', href: url }))
        const data = productJsonLd(product, url)
        if (data) added.push(addToHead('script', { type: 'application/ld+json' }, jsonLd(data)))
      }
    } else if (INDEXABLE) {
      added.push(addToHead('meta', { name: 'robots', content: 'noindex' }))
    }

    return () => {
      added.forEach((el) => el.remove())
      // The next page may already have set its own description.
      if (product && description?.getAttribute('content') === product.description) {
        description.setAttribute('content', originalDescription)
      }
    }
  }, [product, notFound])
}
