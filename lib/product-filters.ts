import type { CatalogProduct } from './products-api'

// Sorting and filtering of the product list by price. The rules match the owner portal's product list.

export type PriceSort = 'price-asc' | 'price-desc'

export const PRICE_SORTS: { value: PriceSort; label: string }[] = [
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'price-asc', label: 'Price: low to high' },
]

export type PriceView = {
  /** Empty means the shop's own order. */
  sort: PriceSort | ''
  /** Whole rupees as typed; empty means no limit. */
  min: string
  max: string
}

export const NO_PRICE_VIEW: PriceView = { sort: '', min: '', max: '' }

/** The sorting in an address or a select, or the shop's own order when it is unknown. */
export const readSort = (value: string | null): PriceView['sort'] => PRICE_SORTS.find((s) => s.value === value)?.value ?? ''

/** Keeps the digits of a typed or pasted price, so that "Rs. 4,500" becomes 4500. */
export const wholeRupees = (text: string) => text.replace(/\D/g, '').slice(0, 9)

export const isRangeReversed = ({ min, max }: PriceView) => min !== '' && max !== '' && Number(min) > Number(max)

type Priced = Pick<CatalogProduct, 'pricesToPay'>

/**
 * Products with a price in the range, sorted by their lowest price. A product
 * priced by model matches when any of its models does. Without a price it is
 * left out of a range and comes last in both directions.
 */
export function applyPrice<T extends Priced>(products: T[], view: PriceView): T[] {
  const { sort, min, max } = view
  const from = min === '' ? 0 : Number(min)
  const to = max === '' ? Infinity : Number(max)
  const found = min === '' && max === '' ? [...products] : products.filter((p) => p.pricesToPay.some((n) => n >= from && n <= to))
  if (sort === '') return found
  const direction = sort === 'price-asc' ? 1 : -1
  return found.sort((a, b) => {
    const [x] = a.pricesToPay
    const [y] = b.pricesToPay
    if (x === undefined || y === undefined) return Number(x === undefined) - Number(y === undefined)
    return (x - y) * direction
  })
}
