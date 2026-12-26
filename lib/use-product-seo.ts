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
  const { priceMin, priceMax, salePrice } = product
  if (priceMin === null) return null
  const shared = {
    priceCurrency: 'LKR',
    availability: `https://schema.org/${SCHEMA_AVAILABILITY[product.availability] ?? 'InStock'}`,
    url,
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    image: product.additionalImages?.map((i) => i.src) ?? [],
    offers:
      priceMax === null || priceMax === priceMin
        ? { '@type': 'Offer', price: salePrice ?? priceMin, ...shared }
        : { '@type': 'AggregateOffer', lowPrice: priceMin, highPrice: priceMax, ...shared },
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
