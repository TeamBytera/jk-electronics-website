/** Product page address. Static export cannot pre-build pages for products added later. */
export const productPath = (slug: string) => `/products/view?slug=${encodeURIComponent(slug)}`
