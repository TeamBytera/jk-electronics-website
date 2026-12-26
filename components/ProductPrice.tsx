import { priceLabel, type CatalogProduct } from '@/lib/products-api'

/** The price, or the old price struck through with the sale price in red. */
export function ProductPrice({ product, className }: { product: CatalogProduct; className: string }) {
  if (!product.price) return null
  if (product.salePrice === null) return <p className={`text-white ${className}`}>{product.price}</p>
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="sr-only">Was </span>
      <s className="text-[0.8em] text-slate-400">{product.price}</s>
      <span className="sr-only"> now </span>
      <span className="font-semibold text-red-400 light-mode:text-red-700">{priceLabel(product.salePrice, null)}</span>
    </p>
  )
}
