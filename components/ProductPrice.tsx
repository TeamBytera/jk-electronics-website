import type { CatalogProduct } from '@/lib/products-api'

/** The price of a product or one of its models, or the old price struck through with the sale price in red. */
export function ProductPrice({ product, className }: { product: Pick<CatalogProduct, 'price' | 'salePrice'> & Partial<Pick<CatalogProduct, 'priceState'>>; className: string }) {
  // Keeps the space, so that the cards don't jump when the price arrives.
  if (product.priceState === 'pending') return <p aria-hidden="true" className={className}>&nbsp;</p>
  if (product.priceState === 'hidden') return <p className={`text-slate-300 ${className}`}>Contact us for price</p>
  if (!product.price) return null
  if (product.salePrice === null) return <p className={`text-white ${className}`}>{product.price}</p>
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="sr-only">Was </span>
      <s className="text-[0.8em] text-slate-400">{product.price}</s>
      <span className="sr-only"> now </span>
      <span className="font-semibold text-red-400 light-mode:text-red-700">{product.salePrice}</span>
    </p>
  )
}
